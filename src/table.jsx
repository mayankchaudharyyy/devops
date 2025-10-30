function WelcomeComponent() {
  return (
    <div className="welcome-container">
      <h2>Hello, welcome to my React App!</h2>

      <img
        src="https://wallpapers.com/images/hd/link-hd-wallpaper-and-background-image-71mfep3ai8bib1mn.jpg"
        alt="Welcome Illustration"
        className="welcome-image"
        width="400"
      />

      <table className="info-table">
        <thead>
          <tr>
            <th>Feature</th>
            <th>Description</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Component Type</td>
            <td>Functional Component</td>
          </tr>
          <tr>
            <td>Styling</td>
            <td>External CSS File</td>
          </tr>
          <tr>
            <td>Framework</td>
            <td>React + Vite</td>
          </tr>
        </tbody>
      </table>
    </div>
  );
}

export default WelcomeComponent;
