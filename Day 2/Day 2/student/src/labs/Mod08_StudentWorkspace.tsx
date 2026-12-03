


  import React, { useState } from "react";

interface FormValues {
  fullName: string;
  email: string;
  password: string;
}

interface FormErrors {
  fullName?: string;
  email?: string;
  password?: string;
}

export function Mod08_StudentWorkspace() {
  const [values, setValues] = useState<FormValues>({
    fullName: "",
    email: "",
    password: ""
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [touched, setTouched] = useState<Record<string, boolean>>({});
  const [submitted, setSubmitted] = useState(false);

  // Pure validation function
  const validateForm = (data: FormValues): FormErrors => {
    const newErrors: FormErrors = {};

    if (!data.fullName.trim()) {
      newErrors.fullName = "Full name is required";
    } else if (data.fullName.trim().length < 3) {
      newErrors.fullName = "Name must contain at least 3 characters";
    }

    if (!data.email.trim()) {
      newErrors.email = "Email is required";
    } else if (
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email.trim())
    ) {
      newErrors.email = "Enter a valid college email address";
    }

    if (!data.password.trim()) {
      newErrors.password = "Password is required";
    } else if (data.password.length < 6) {
      newErrors.password = "Password must contain at least 6 characters";
    } else if (!/\d/.test(data.password)) {
      newErrors.password = "Password must contain at least one number";
    }

    return newErrors;
  };

  // Handle input changes
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;

    const updatedValues = {
      ...values,
      [name]: value
    };

    setValues(updatedValues);
    setSubmitted(false);

    if (touched[name]) {
      setErrors(validateForm(updatedValues));
    }
  };

  // Handle blur
  const handleBlur = (e: React.FocusEvent<HTMLInputElement>) => {
    const { name } = e.target;

    setTouched((prev) => ({
      ...prev,
      [name]: true
    }));

    setErrors(validateForm(values));
  };

  // Handle form submission
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const validationErrors = validateForm(values);

    setErrors(validationErrors);
    setTouched({
      fullName: true,
      email: true,
      password: true
    });

    if (Object.keys(validationErrors).length === 0) {
      setSubmitted(true);
    } else {
      setSubmitted(false);
    }
  };

  const passwordStrength =
    values.password.length === 0
      ? 0
      : values.password.length < 6
        ? 1
        : !/\d/.test(values.password)
          ? 2
          : 3;

  const inputStyle = (hasError: boolean): React.CSSProperties => ({
    width: "100%",
    padding: "14px",
    borderRadius: "10px",
    border: hasError ? "2px solid #ef4444" : "1px solid #cbd5e1",
    outline: "none",
    fontSize: "15px",
    boxSizing: "border-box",
    marginTop: "8px",
    background: "#f8fafc"
  });

  return (
    <div style={{
      minHeight: "100vh",
      padding: "35px 15px",
      background: "linear-gradient(135deg,#0f172a,#312e81,#6d28d9)",
      fontFamily: "Arial, sans-serif",
      boxSizing: "border-box"
    }}>

      <div style={{
        maxWidth: "950px",
        margin: "auto",
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit,minmax(280px,1fr))",
        background: "white",
        borderRadius: "22px",
        overflow: "hidden",
        boxShadow: "0 20px 50px rgba(0,0,0,0.25)"
      }}>

        {/* Left Side */}
        <div style={{
          background: "linear-gradient(160deg,#4338ca,#7c3aed)",
          color: "white",
          padding: "35px 25px"
        }}>

          <div style={{ fontSize: "40px" }}>🎓</div>

          <h1 style={{ fontSize: "32px" }}>
            CampusConnect
          </h1>

          <h3>One Step Closer to Your Future!</h3>

          <p style={{ lineHeight: "1.8", color: "#ede9fe" }}>
            Create your student account and become part of
            a smarter and more connected campus community.
          </p>

          <div style={{
            marginTop: "35px",
            padding: "18px",
            borderRadius: "14px",
            background: "rgba(255,255,255,0.15)"
          }}>
            <h3>✨ Why Join Us?</h3>
            <p>✓ Student community</p>
            <p>✓ Campus updates</p>
            <p>✓ Learning opportunities</p>
            <p>✓ Secure student registration</p>
          </div>

          <p style={{ marginTop: "35px", fontSize: "13px" }}>
            SMART CAMPUS • SMART FUTURE
          </p>
        </div>

        {/* Right Side */}
        <div style={{ padding: "35px 25px" }}>

          <h2 style={{ color: "#312e81" }}>
            Create Your Account
          </h2>

          <p style={{ color: "#64748b" }}>
            Fill in your details to get started.
          </p>

          {submitted && (
            <div style={{
              padding: "15px",
              background: "#dcfce7",
              color: "#166534",
              borderRadius: "10px",
              marginBottom: "20px"
            }}>
              🎉 Registration Successful!
              <br />
              Welcome to CampusConnect, {values.fullName.trim()}!
            </div>
          )}

          <form onSubmit={handleSubmit} noValidate>

            {/* Full Name */}
            <label style={{ fontWeight: "bold" }}>
              Full Name
            </label>

            <input
              name="fullName"
              value={values.fullName}
              onChange={handleChange}
              onBlur={handleBlur}
              placeholder="Enter your full name"
              style={inputStyle(!!(touched.fullName && errors.fullName))}
            />

            {touched.fullName && errors.fullName && (
              <p style={{ color: "#dc2626", fontSize: "13px" }}>
                ⚠ {errors.fullName}
              </p>
            )}

            {/* Email */}
            <label style={{ fontWeight: "bold", display: "block", marginTop: "20px" }}>
              College Email
            </label>

            <input
              type="email"
              name="email"
              value={values.email}
              onChange={handleChange}
              onBlur={handleBlur}
              placeholder="example@college.edu"
              style={inputStyle(!!(touched.email && errors.email))}
            />

            {touched.email && errors.email && (
              <p style={{ color: "#dc2626", fontSize: "13px" }}>
                ⚠ {errors.email}
              </p>
            )}

            {/* Password */}
            <label style={{ fontWeight: "bold", display: "block", marginTop: "20px" }}>
              Password
            </label>

            <input
              type="password"
              name="password"
              value={values.password}
              onChange={handleChange}
              onBlur={handleBlur}
              placeholder="Create a password"
              style={inputStyle(!!(touched.password && errors.password))}
            />

            {touched.password && errors.password && (
              <p style={{ color: "#dc2626", fontSize: "13px" }}>
                ⚠ {errors.password}
              </p>
            )}

            {/* Password Strength */}
            <div style={{ marginTop: "12px" }}>
              <div style={{
                display: "flex",
                gap: "5px"
              }}>
                {[1, 2, 3].map((level) => (
                  <div
                    key={level}
                    style={{
                      height: "6px",
                      flex: 1,
                      borderRadius: "5px",
                      background:
                        passwordStrength >= level
                          ? level === 1
                            ? "#ef4444"
                            : level === 2
                              ? "#f59e0b"
                              : "#16a34a"
                          : "#e2e8f0"
                    }}
                  />
                ))}
              </div>

              <small style={{ color: "#64748b" }}>
                Password strength: {
                  ["Not entered", "Weak", "Medium", "Good"][passwordStrength]
                }
              </small>
            </div>

            <button
              type="submit"
              style={{
                width: "100%",
                padding: "15px",
                marginTop: "25px",
                background: "linear-gradient(90deg,#4338ca,#7c3aed)",
                color: "white",
                border: "none",
                borderRadius: "10px",
                fontSize: "16px",
                fontWeight: "bold",
                cursor: "pointer"
              }}
            >
              🚀 Submit & Validate
            </button>

          </form>

          {/* Live Profile Preview */}
          <div style={{
            marginTop: "25px",
            padding: "15px",
            background: "#f1f5f9",
            borderRadius: "12px"
          }}>
            <h3 style={{ color: "#312e81" }}>
              👤 Live Profile Preview
            </h3>

            <p> Name: {values.fullName || "Not entered"}</p>
            <p> Email: {values.email || "Not entered"}</p>
            <p> Status: {submitted ? "Registered ✅" : "Pending ⏳"}</p>
          </div>

        </div>
      </div>

      <p style={{
        textAlign: "center",
        color: "#ddd6fe",
        marginTop: "20px",
        fontSize: "13px"
      }}>
        Built with React useState • Pure Validation • Form Handling
      </p>

    </div>
  );
}

export default Mod08_StudentWorkspace;