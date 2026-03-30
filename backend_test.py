import requests
import sys
import json
import tempfile
import os
from datetime import datetime

class PortfolioAPITester:
    def __init__(self, base_url="https://spandana-portfolio-1.preview.emergentagent.com"):
        self.base_url = base_url
        self.tests_run = 0
        self.tests_passed = 0
        self.test_results = []

    def log_test(self, name, success, details=""):
        """Log test result"""
        self.tests_run += 1
        if success:
            self.tests_passed += 1
            print(f"✅ {name} - PASSED")
        else:
            print(f"❌ {name} - FAILED: {details}")
        
        self.test_results.append({
            "test": name,
            "status": "PASSED" if success else "FAILED",
            "details": details
        })

    def test_root_endpoint(self):
        """Test GET /api/"""
        try:
            response = requests.get(f"{self.base_url}/api/", timeout=10)
            success = response.status_code == 200
            details = f"Status: {response.status_code}"
            if success:
                data = response.json()
                details += f", Response: {data}"
            self.log_test("Root API Endpoint", success, details)
            return success
        except Exception as e:
            self.log_test("Root API Endpoint", False, str(e))
            return False

    def test_contact_endpoint(self):
        """Test POST /api/contact"""
        try:
            test_data = {
                "name": "Test User",
                "email": "test@example.com",
                "message": "This is a test message from automated testing."
            }
            response = requests.post(f"{self.base_url}/api/contact", json=test_data, timeout=15)
            success = response.status_code == 200
            details = f"Status: {response.status_code}"
            if success:
                data = response.json()
                details += f", Response: {data}"
            self.log_test("Contact Form Submission", success, details)
            return success
        except Exception as e:
            self.log_test("Contact Form Submission", False, str(e))
            return False

    def test_resume_url_endpoint(self):
        """Test GET /api/resume-url"""
        try:
            response = requests.get(f"{self.base_url}/api/resume-url", timeout=10)
            success = response.status_code == 200
            details = f"Status: {response.status_code}"
            if success:
                data = response.json()
                details += f", URL: {data.get('url', 'No URL found')}"
                # Verify the URL is accessible
                if 'url' in data:
                    resume_response = requests.head(data['url'], timeout=10)
                    if resume_response.status_code == 200:
                        details += " (URL accessible)"
                    else:
                        details += f" (URL not accessible: {resume_response.status_code})"
            self.log_test("Resume URL Endpoint", success, details)
            return success
        except Exception as e:
            self.log_test("Resume URL Endpoint", False, str(e))
            return False

    def test_gallery_endpoint(self):
        """Test GET /api/gallery"""
        try:
            # Test without category filter
            response = requests.get(f"{self.base_url}/api/gallery", timeout=10)
            success = response.status_code == 200
            details = f"Status: {response.status_code}"
            if success:
                data = response.json()
                details += f", Items count: {len(data)}"
                
                # Test with category filter
                response_filtered = requests.get(f"{self.base_url}/api/gallery?category=family", timeout=10)
                if response_filtered.status_code == 200:
                    filtered_data = response_filtered.json()
                    details += f", Filtered items: {len(filtered_data)}"
                
            self.log_test("Gallery Endpoint", success, details)
            return success
        except Exception as e:
            self.log_test("Gallery Endpoint", False, str(e))
            return False

    def test_upload_endpoint(self):
        """Test POST /api/upload"""
        try:
            # Create a small test image file
            test_content = b"Test image content for upload testing"
            
            files = {
                'file': ('test_image.jpg', test_content, 'image/jpeg')
            }
            data = {
                'category': 'memories',
                'caption': 'Test upload from automated testing'
            }
            
            response = requests.post(f"{self.base_url}/api/upload", files=files, data=data, timeout=30)
            success = response.status_code == 200
            details = f"Status: {response.status_code}"
            
            if success:
                upload_data = response.json()
                details += f", Upload ID: {upload_data.get('id', 'No ID')}"
                # Store the uploaded item ID for potential cleanup
                self.uploaded_item_id = upload_data.get('id')
            
            self.log_test("File Upload Endpoint", success, details)
            return success
        except Exception as e:
            self.log_test("File Upload Endpoint", False, str(e))
            return False

    def test_file_serving_endpoint(self):
        """Test GET /api/files/{path}"""
        try:
            # First get gallery items to find a file path
            gallery_response = requests.get(f"{self.base_url}/api/gallery", timeout=10)
            if gallery_response.status_code != 200:
                self.log_test("File Serving Endpoint", False, "Could not fetch gallery to test file serving")
                return False
            
            gallery_items = gallery_response.json()
            if not gallery_items:
                self.log_test("File Serving Endpoint", False, "No gallery items found to test file serving")
                return False
            
            # Try to access the first file
            first_item = gallery_items[0]
            if 'storage_path' not in first_item:
                self.log_test("File Serving Endpoint", False, "No storage_path found in gallery item")
                return False
            
            file_path = first_item['storage_path']
            response = requests.get(f"{self.base_url}/api/files/{file_path}", timeout=15)
            success = response.status_code == 200
            details = f"Status: {response.status_code}, Content-Type: {response.headers.get('content-type', 'Unknown')}"
            
            self.log_test("File Serving Endpoint", success, details)
            return success
        except Exception as e:
            self.log_test("File Serving Endpoint", False, str(e))
            return False

    def test_delete_gallery_item(self):
        """Test DELETE /api/gallery/{item_id}"""
        try:
            # Use the uploaded item ID if available
            if hasattr(self, 'uploaded_item_id') and self.uploaded_item_id:
                response = requests.delete(f"{self.base_url}/api/gallery/{self.uploaded_item_id}", timeout=10)
                success = response.status_code == 200
                details = f"Status: {response.status_code}"
                if success:
                    data = response.json()
                    details += f", Response: {data}"
                self.log_test("Delete Gallery Item", success, details)
                return success
            else:
                self.log_test("Delete Gallery Item", False, "No uploaded item ID available for deletion test")
                return False
        except Exception as e:
            self.log_test("Delete Gallery Item", False, str(e))
            return False

    def run_all_tests(self):
        """Run all API tests"""
        print("🚀 Starting Portfolio API Tests...")
        print(f"Testing against: {self.base_url}")
        print("-" * 50)
        
        # Test basic connectivity first
        if not self.test_root_endpoint():
            print("❌ Root endpoint failed - API may be down")
            return False
        
        # Test all endpoints
        self.test_contact_endpoint()
        self.test_resume_url_endpoint()
        self.test_gallery_endpoint()
        self.test_upload_endpoint()
        self.test_file_serving_endpoint()
        self.test_delete_gallery_item()
        
        # Print summary
        print("-" * 50)
        print(f"📊 Test Results: {self.tests_passed}/{self.tests_run} passed")
        
        if self.tests_passed == self.tests_run:
            print("🎉 All tests passed!")
            return True
        else:
            print(f"⚠️  {self.tests_run - self.tests_passed} tests failed")
            return False

def main():
    tester = PortfolioAPITester()
    success = tester.run_all_tests()
    
    # Save detailed results
    results = {
        "timestamp": datetime.now().isoformat(),
        "total_tests": tester.tests_run,
        "passed_tests": tester.tests_passed,
        "success_rate": f"{(tester.tests_passed/tester.tests_run)*100:.1f}%" if tester.tests_run > 0 else "0%",
        "test_details": tester.test_results
    }
    
    with open("/app/backend_test_results.json", "w") as f:
        json.dump(results, f, indent=2)
    
    return 0 if success else 1

if __name__ == "__main__":
    sys.exit(main())