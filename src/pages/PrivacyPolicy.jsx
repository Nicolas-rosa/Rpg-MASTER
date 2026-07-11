const PrivacyPolicy = () => {
  return (
    <main className="min-h-screen bg-gray-900 text-gray-300 px-4 py-12">
      <div className="max-w-3xl mx-auto bg-gray-800 bg-opacity-60 rounded-lg p-8 border border-gray-700">
        <h1 className="text-3xl md:text-4xl font-bold text-amber-500 mb-6">
          Privacy Policy
        </h1>

        <p className="mb-4">
          Last updated: {new Date().getFullYear()}
        </p>

        <p className="mb-4">
          RPG Master ("we", "our", or "the site") is a free tool that helps
          Dungeons & Dragons players create and customize characters. This
          page explains what information is collected when you use the site
          and how it is used.
        </p>

        <h2 className="text-2xl font-semibold text-yellow-400 mt-8 mb-3">
          Information We Collect
        </h2>
        <p className="mb-4">
          RPG Master does not require an account and does not collect
          personal information to use its core features (browsing races,
          classes, equipment, and building a character sheet). Character data
          you create is processed in your browser and is not stored on our
          servers unless explicitly stated otherwise.
        </p>

        <h2 className="text-2xl font-semibold text-yellow-400 mt-8 mb-3">
          Third-Party Services
        </h2>
        <p className="mb-4">
          This site uses the public{' '}
          <a
            href="https://www.dnd5eapi.co/"
            className="text-amber-400 underline"
            target="_blank"
            rel="noreferrer"
          >
            D&D 5e API
          </a>{' '}
          to display information about races, classes, and equipment. We also
          use Google AdSense to display advertising. Google and its partners
          may use cookies and similar technologies to serve ads based on your
          prior visits to this or other websites.
        </p>

        <h2 className="text-2xl font-semibold text-yellow-400 mt-8 mb-3">
          Cookies
        </h2>
        <p className="mb-4">
          Third-party vendors, including Google, use cookies to serve ads
          based on a user's prior visits to this website or other websites.
          Google's use of advertising cookies enables it and its partners to
          serve ads based on your visit to this site and/or other sites on
          the Internet. You may opt out of personalized advertising by
          visiting{' '}
          <a
            href="https://adssettings.google.com/"
            className="text-amber-400 underline"
            target="_blank"
            rel="noreferrer"
          >
            Google Ads Settings
          </a>
          .
        </p>

        <h2 className="text-2xl font-semibold text-yellow-400 mt-8 mb-3">
          Contact
        </h2>
        <p className="mb-4">
          If you have questions about this privacy policy, you can reach out
          through the{' '}
          <a href="/Contact" className="text-amber-400 underline">
            Contact page
          </a>
          .
        </p>
      </div>
    </main>
  );
};

export default PrivacyPolicy;
