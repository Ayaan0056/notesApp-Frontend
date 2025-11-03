import { useEffect } from "react";

function VerifyEmail() {
  useEffect(() => {
    const verify = async () => {
      const token = new URLSearchParams(window.location.search).get("token");
      if (!token) {
        window.location.href = "/verification-failed";
        return;
      }

      try {
        const res = await fetch("http://localhost:8000/api/users/verify", {
          method: "GET",
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });
        const data = await res.json();

        if (data.success) {
          window.location.href = "/verification-success";
        } else {
          window.location.href = "/verification-failed";
        }
      } catch (err) {
        window.location.href = "/verification-failed";
      }
    };

    verify();
  }, []);

  return <p>Verifying your email...</p>;
}

export default VerifyEmail;
