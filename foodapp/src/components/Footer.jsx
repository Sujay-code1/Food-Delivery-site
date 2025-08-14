import React from 'react';

const Footer = () => {
  return (
    <div className="bg-amber-600 text-white py-8 px-4">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-5 gap-8">
        
        {/* Brand Section */}
        <div>
          <h1 className="text-2xl font-bold mb-2">Foody Boss</h1>
          <p>© 2025 Foody Boss Limited</p>
        </div>

        {/* Company Links */}
        <div>
          <h2 className="font-semibold mb-2">Company</h2>
          <ul className="space-y-1">
            <li>About Us</li>
            <li>Foody Corporate</li>
            <li>Careers</li>
            <li>Team</li>
            <li>Foody One</li>
            <li>Foody Instamart</li>
            <li>Foody Dineout</li>
            <li>Foody Genie</li>
            <li>Minis</li>
            <li>Pyng</li>
          </ul>
        </div>

        {/* Contact Us Links */}
        <div>
          <h2 className="font-semibold mb-2">Contact us</h2>
          <ul className="space-y-1">
            <li>Help & Support</li>
            <li>Partner with us</li>
            <li>Ride with us</li>
          </ul>

          <h2 className="font-semibold mt-4 mb-2">Legal</h2>
          <ul className="space-y-1">
            <li>Terms & Conditions</li>
            <li>Cookie Policy</li>
            <li>Privacy Policy</li>
            <li>Investor Relations</li>
          </ul>
        </div>

        {/* Available In Links */}
        <div>
          <h2 className="font-semibold mb-2">Available in:</h2>
          <ul className="space-y-1">
            <li>Bangalore</li>
            <li>Gurgaon</li>
            <li>Hyderabad</li>
            <li>Delhi</li>
            <li>Mumbai</li>
            <li>Pune</li>
          </ul>
        </div>

        {/* Life at Foody Boss & Social Links */}
        <div>
          <h2 className="font-semibold mb-2">Life at Foody Boss</h2>
          <ul className="space-y-1">
            <li>Explore with Foody Boss</li>
            <li>Foody News</li>
            <li>Snackables</li>
          </ul>

          <h2 className="font-semibold mt-4 mb-2">Social Links</h2>
          <div className="flex space-x-4">
            <i className="fab fa-linkedin"></i>
            <i className="fab fa-instagram"></i>
            <i className="fab fa-facebook"></i>
            <i className="fab fa-pinterest"></i>
            <i className="fab fa-twitter"></i>
          </div>
        </div>

      </div>
    </div>
  )
}

export default Footer;
