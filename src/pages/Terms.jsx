
import { Link } from 'react-router-dom'

function Terms() {
  return (
    <main className="legal-page">
      <article className="legal-container">
        <span className="legal-badge">OUR AGREEMENT WITH YOU</span>

        <h1>Terms of Service</h1>

        <p className="legal-date">
          Last updated: December 8, 2026
        </p>

        <p>
          Welcome to Habit Detector. By accessing or using
          this application, you agree to these Terms of Service.
        </p>

        <h2>1. About Habit Detector</h2>

        <p>
          Habit Detector is a productivity and habit tracking
          application designed to help users build consistent
          routines, monitor progress and manage focus sessions.
        </p>

        <h2>2. User Accounts</h2>

        <p>
          You are responsible for providing accurate account
          information, maintaining the confidentiality of your
          credentials and protecting access to your account.
        </p>

        <h2>3. Acceptable Use</h2>

        <p>Users must not:</p>

        <ul>
          <li>Attempt to access another user's account.</li>
          <li>Interfere with the security of the application.</li>
          <li>Use the platform for illegal activities.</li>
          <li>Introduce malicious software or harmful content.</li>
          <li>Abuse or disrupt application services.</li>
        </ul>

        <h2>4. Your Data</h2>

        <p>
          You retain ownership of the personal habit information
          you submit. We process this information to provide
          application functionality as described in our
          Privacy Policy.
        </p>

        <h2>5. Pricing and Subscriptions</h2>

        <p>
          Habit Detector may introduce paid subscription plans
          and additional premium features in the future.
          Applicable pricing and payment terms will be presented
          before any purchase is made.
        </p>

        <h2>6. Service Availability</h2>

        <p>
          We aim to provide a reliable experience, but the
          application may occasionally be unavailable due to
          maintenance, technical issues or service interruptions.
        </p>

        <h2>7. Disclaimer</h2>

        <p>
          Habit Detector is a productivity tool and does not
          guarantee specific personal, professional or health
          outcomes. The application is provided as available,
          subject to applicable law.
        </p>

        <h2>8. Account Termination</h2>

        <p>
          Accounts may be restricted or suspended for serious
          violations of these terms or misuse of the platform.
          Users may contact us to request account deletion.
        </p>

        <h2>9. Changes to These Terms</h2>

        <p>
          These terms may be updated as Habit Detector evolves.
          The latest version will be available on this page.
        </p>

        <h2>10. Contact Information</h2>

        <p>
          For questions regarding these terms, contact:
        </p>

        <a href="mailto:shantanurai7348@gmail.com">
          shantanurai7348@gmail.com
        </a>

        <div className="legal-footer">
          <Link to="/">← Back to Home</Link>
          <Link to="/privacy">Privacy Policy →</Link>
        </div>
      </article>
    </main>
  )
}

export default Terms
