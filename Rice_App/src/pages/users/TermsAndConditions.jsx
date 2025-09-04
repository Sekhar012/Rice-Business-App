import React from 'react';
import Footer from '../../components/common/Footer';

const TermsAndConditions = () => {
  return (
    <div className="container my-5">
      <div className="card shadow-lg border-0">
        {/* Header */}
        <div className="card-header bg-light text-center py-4 border-bottom">
          <h1 className="text-primary mb-2"><i className="bi bi-file-earmark-text me-2"></i>Terms & Conditions</h1>
          <p className="text-muted mb-0">Effective Date:02/08/2025 <span className="badge bg-secondary">[03/09/2025]</span></p>
        </div>

        {/* Body */}
        <div className="card-body p-4">

          {/* Section Template */}
          <div className="mb-5">
            <h4 className="text-primary"><i className="bi bi-person-fill-check me-2"></i>1. Eligibility</h4>
            <p>
              To use this App, you must be at least 18 years old or the age of majority in your jurisdiction.
              By using this app, you agree to these Terms and our Privacy Policy.
            </p>
          </div>

          <div className="mb-5">
            <h4 className="text-primary"><i className="bi bi-bag-fill me-2"></i>2. Services Provided</h4>
            <p>
              Our App allows users to browse, purchase rice and rice-related products, track orders, and receive offers and support.
              We may update or discontinue services at any time.
            </p>
          </div>

          <div className="mb-5">
            <h4 className="text-primary"><i className="bi bi-person-lines-fill me-2"></i>3. Account Registration</h4>
            <p>
              You may need to register an account. You’re responsible for securing your login credentials and keeping your data accurate.
            </p>
          </div>

          <div className="mb-5">
            <h4 className="text-primary"><i className="bi bi-credit-card-fill me-2"></i>4. Orders and Payments</h4>
            <p>
              All prices are subject to change. We reserve the right to cancel orders if necessary. Payments must be completed via available secure options.
            </p>
          </div>

          <div className="mb-5">
            <h4 className="text-primary"><i className="bi bi-truck me-2"></i>5. Shipping and Delivery</h4>
            <p>
              Delivery times are estimates. We are not responsible for third-party delays or incorrect delivery info provided by you.
            </p>
          </div>

          <div className="mb-5">
            <h4 className="text-primary"><i className="bi bi-arrow-counterclockwise me-2"></i>6. Cancellations and Returns</h4>
            <div className="alert alert-info">
              Returns are accepted only for damaged or incorrect products reported within <strong>[2 days]</strong>.
            </div>
            <p>Refunds will be made to the original payment method after verification.</p>
          </div>

          <div className="mb-5">
            <h4 className="text-primary"><i className="bi bi-exclamation-triangle-fill me-2"></i>7. User Conduct</h4>
            <p>
              You agree not to use the App for unlawful purposes, upload malicious content, or attempt unauthorized access.
            </p>
          </div>

          <div className="mb-5">
            <h4 className="text-primary"><i className="bi bi-c-circle-fill me-2"></i>8. Intellectual Property</h4>
            <p>
              All content including images, logos, and data belongs to <strong>[Rice World]</strong>. Do not reproduce without written permission.
            </p>
          </div>

          <div className="mb-5">
            <h4 className="text-primary"><i className="bi bi-shield-lock-fill me-2"></i>9. Privacy Policy</h4>
            <p>
              View our full <a href="/privacy-policy" className="text-decoration-underline">Privacy Policy</a> to understand how we use and protect your data.
            </p>
          </div>

          <div className="mb-5">
            <h4 className="text-primary"><i className="bi bi-bounding-box-circles me-2"></i>10. Limitation of Liability</h4>
            <p>
              We are not liable for indirect damages, lost profits, or service unavailability due to technical issues or external disruptions.
            </p>
          </div>

          <div className="mb-5">
            <h4 className="text-primary"><i className="bi bi-x-circle-fill me-2"></i>11. Termination</h4>
            <p>
              We reserve the right to suspend or terminate your account if you breach these Terms or misuse the platform.
            </p>
          </div>

          <div className="mb-5">
            <h4 className="text-primary"><i className="bi bi-arrow-repeat me-2"></i>12. Modifications to Terms</h4>
            <p>
              These Terms may be revised periodically. Continued use of the App after changes implies your agreement to the new terms.
            </p>
          </div>

          <div className="mb-5">
            <h4 className="text-primary"><i className="bi bi-globe me-2"></i>13. Governing Law</h4>
            <p>
              These Terms are governed by the laws of <strong>[AndhraPradesh]</strong>.
              Disputes shall be resolved in the courts of .
            </p>
          </div>

          <div>
            <h4 className="text-primary"><i className="bi bi-telephone-fill me-2"></i>14. Contact Us</h4>
            <div className="bg-light p-3 rounded border">
              <p className="mb-1">
                📧 Email: <a href="mailto:support@yourapp.com">Ganesh@gamil.com</a>
              </p>
              <p className="mb-1">📞 Phone: [7569009239]</p>
              <p className="mb-0">🏢 Address: [Rice World]</p>
            </div>
          </div>

        </div>
      </div>
      
    </div>

  );
};

export default TermsAndConditions;