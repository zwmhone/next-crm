export default function Header({ user }) {
  return (
    <header className="appHeader">
      <div className="headerBrand">
        <div className="brandText">
          <div className="brandTop">CLaaS</div>
          <div className="brandBottom">
            <span className="brandAccent">2</span>saaS
          </div>
        </div>
      </div>

      <div className="headerRight">
        <div className="avatarCircle">{user?.initials || "U"}</div>
      </div>
    </header>
  );
}
