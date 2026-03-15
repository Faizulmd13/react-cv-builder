import "./PersonalInfo.css";

function PersonalInfo({ data, onChange }) {
  return (
    <section className="form-card">
      <h2>Personal Details</h2>
      <div className="personal-info-grid">
        <div className="input-group">
          <label htmlFor="fullName">Full Name</label>
          <input
            type="text"
            id="fullName"
            name="fullName"
            placeholder="Full Name"
            value={data.fullName}
            onChange={onChange}
          />
        </div>

        <div className="input-group">
          <label htmlFor="email">Email</label>
          <input
            type="email"
            id="email"
            name="email"
            placeholder="name@mail.com"
            value={data.email}
            onChange={onChange}
          />
        </div>

        <div className="input-group">
          <label htmlFor="phoneNumber">Phone Number</label>
          <input
            type="text"
            id="phoneNumber"
            name="phoneNumber"
            placeholder="+44 324 098 5521"
            value={data.phoneNumber}
            onChange={onChange}
          />
        </div>

        <div className="input-group">
          <label htmlFor="address">Address</label>
          <input
            type="text"
            id="address"
            name="address"
            placeholder="London, UK"
            value={data.address}
            onChange={onChange}
          />
        </div>
      </div>
    </section>
  );
}

export default PersonalInfo;
