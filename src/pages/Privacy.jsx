
import { Link } from 'react-router-dom'

function Privacy() {
  return (
    <main className="legal-page">
      <article className="legal-container">
        <span className="legal-badge">YOUR PRIVACY MATTERS</span>

        <h1>Privacy Policy</h1>

        <p className="legal-date">
          Last updated: December 8, 2026
        </p>

        <p>
          Welcome to Habit Detector. This Privacy Policy explains
          how we collect, use and manage your personal information
          when you use our habit tracking application.
        </p>

        <h2>1. Information We Collect</h2>

        <p>We may collect the following information:</p>

        <ul>
          <li>Your name and email address.</li>
          <li>Account and authentication information.</li>
          <li>Habits, completion records and progress data.</li>
          <li>Focus timer sessions and activity records.</li>
          <li>Information provided through Google Sign-In, if used.</li>
        </ul>

        <h2>2. How We Use Your Information</h2>

        <ul>
          <li>To create and manage your account.</li>
          <li>To provide habit tracking and productivity features.</li>
          <li>To synchronize your progress across devices.</li>
          <li>To provide authentication and account security.</li>
          <li>To maintain and improve the application.</li>
        </ul>

        <h2>3. Google Sign-In</h2>

        <p>
          If you choose to sign in using Google, Habit Detector
          uses the account information authorized by you to
          authenticate your identity and manage your account.
          Our Google Sign-In integration is intended to use
          basic profile and email information, not your Gmail,
          Google Drive or other private Google content.
        </p>

        <h2>4. Third-Party Services</h2>

        <p>
          Habit Detector uses third-party service providers,
          including Supabase for authentication and database
          services, Vercel for website hosting, and Google
          for optional Google authentication.
        </p>

        <h2>5. Data Security</h2>

        <p>
          We aim to protect your information through appropriate
          authentication and access controls. However, no online
          service can guarantee absolute security.
        </p>

        <h2>6. Data Retention and Deletion</h2>

        <p>
          Account and habit information may be retained while
          your account remains active. You may contact us to
          request access, correction or deletion of your
          personal information.
        </p>

        <h2>7. Cookies and Local Storage</h2>

        <p>
          Habit Detector may use browser storage and session
          information to maintain authentication, remember
          preferences and support application functionality.
        </p>

        <h2>8. Changes to This Policy</h2>

        <p>
          We may update this Privacy Policy as the application
          develops. Updated policies will be published on this page.
        </p>

        <h2>9. Contact Us</h2>

        <p>
          For privacy-related questions or data deletion requests,
          contact us at:
        </p>

        <a href="mailto:shantanurai7348@gmail.com">
          shantanurai7348@gmail.com
        </a>

        <div className="legal-footer">
          <Link to="/">← Back to Home</Link>
          <Link to="/terms">Terms of Service →</Link>
        </div>
      </article>
    </main>
  )
}

export default Privacy
