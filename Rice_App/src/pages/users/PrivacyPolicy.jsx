import React from 'react';

const PrivacyPolicy = () => {
  return (
    <div className="container my-5">
      <div className="card shadow border-0">
        {/* Header Section */}
        <div className="card-header bg-light border-bottom py-4">
          <h1 className="text-center mb-0"><i className="bi bi-shield-lock-fill me-2"></i>Privacy Policy</h1>
          <p className="text-center text-muted mt-2">Effective Date: <span className="badge bg-secondary">[03/09/2025]</span></p>
        </div>

        {/* Body */}
        <div className="card-body p-4">
          <div className="alert alert-info mb-4" role="alert">
            We value your privacy. This policy explains how your information is collected, used, and safeguarded.
          </div>

          {/* Section: Introduction */}
          <section className="mb-5">
            <h4 className="text-primary"><i className="bi bi-person-badge-fill me-2"></i>1. Introduction</h4>
            <p>
              This Privacy Policy explains how <strong>[Rice World]</strong> ("we", "us", or "our") collects,
              uses, and protects your data when using our Rice Business App (the "App").
            </p>
          </section>

          {/* Section: Information We Collect */}
          <section className="mb-5">
            <h4 className="text-primary"><i className="bi bi-collection-fill me-2"></i>2. Information We Collect</h4>
            <ul className="list-group list-group-flush">
              <li className="list-group-item">📍 <strong>Personal Info:</strong> Name, Email, Phone, Address</li>
              <li className="list-group-item">💳 <strong>Payment Data:</strong> Handled securely via third parties</li>
              <li className="list-group-item">📱 <strong>Device & Usage:</strong> App behavior, pages viewed, IP address</li>
              <li className="list-group-item">📌 <strong>Location:</strong> If permission is granted, for delivery purposes</li>
            </ul>
          </section>

          {/* Section: How We Use Your Data */}
          <section className="mb-5">
            <h4 className="text-primary"><i className="bi bi-gear-fill me-2"></i>3. How We Use Your Information</h4>
            <ul className="ps-3">
              <li>To fulfill rice orders and provide delivery updates</li>
              <li>To improve our app functionality and user experience</li>
              <li>To process payments securely</li>
              <li>To provide customer service</li>
              <li>To comply with legal regulations</li>
            </ul>
          </section>

          {/* Section: Sharing of Information */}
          <section className="mb-5">
            <h4 className="text-primary"><i className="bi bi-people-fill me-2"></i>4. Sharing of Information</h4>
            <p>We never sell or rent your data. Information may be shared with:</p>
            <ul>
              <li>✅ Delivery partners for shipping</li>
              <li>✅ Payment gateways for secure transactions</li>
              <li>✅ Authorities if legally required</li>
            </ul>
          </section>

          {/* Section: Data Security */}
          <section className="mb-5">
            <h4 className="text-primary"><i className="bi bi-lock-fill me-2"></i>5. Data Security</h4>
            <p>
              We use encryption and secure infrastructure to protect your data. However, no internet method is 100% secure.
              Please use strong passwords and protect your device.
            </p>
          </section>

          {/* Section: Your Rights */}
          <section className="mb-5">
            <h4 className="text-primary"><i className="bi bi-person-check-fill me-2"></i>6. Your Rights</h4>
            <ul>
              <li>🔍 Request access to your personal data</li>
              <li>✏️ Request corrections or updates</li>
              <li>🗑️ Request deletion of data (with limitations)</li>
            </ul>
          </section>

          {/* Section: Cookies */}
          <section className="mb-5">
            <h4 className="text-primary"><i className="bi bi-cookie me-2"></i>7. Cookies and Tracking</h4>
            <p>
              We may use cookies to remember your preferences and analyze usage patterns.
              You may disable cookies through your browser settings.
            </p>
          </section>

          {/* Section: Third-Party Links */}
          <section className="mb-5">
            <h4 className="text-primary"><i className="bi bi-box-arrow-up-right me-2"></i>8. Third-Party Links</h4>
            <p>
              Our App may link to external sites. We are not responsible for their privacy practices. Please review their policies.
            </p>
          </section>

          {/* Section: Changes */}
          <section className="mb-5">
            <h4 className="text-primary"><i className="bi bi-arrow-repeat me-2"></i>9. Changes to this Policy</h4>
            <p>
              We may update this policy from time to time. Any changes will be posted here with the effective date.
              Your continued use indicates acceptance of the revised policy.
            </p>
          </section>

          {/* Section: Contact */}
          <section>
            <h4 className="text-primary"><i className="bi bi-envelope-fill me-2"></i>10. Contact Us</h4>
            <p>
              If you have any questions, reach out to us:<br />
              📧 <a href="mailto:support@yourapp.com">ganeshh@gmail.com</a><br />
              📞 Phone: [7569009239]<br />
              🏢 Address: [Vijayawada]
            </p>
          </section>
        </div>
      </div>
    </div>
  );
};

export default PrivacyPolicy;