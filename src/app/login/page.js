'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [otp, setOtp] = useState('');
  const [error, setError] = useState('');
  const [step, setStep] = useState('login'); // or 'otp'

  const handleLogin = async (e) => {
    e.preventDefault();
    setError('');

    const res = await fetch('/api/login', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
      headers: { 'Content-Type': 'application/json' },
    });

    if (res.ok) {
      const data = await res.json();
      if (data.step === 'otp-required') {
        setStep('otp');
      }
    } else {
      const data = await res.json();
      setError(data.error || 'Login failed');
    }
  };

  const handleOtpVerify = async (e) => {
    e.preventDefault();
    setError('');

    const res = await fetch('/api/verify-otp', {
      method: 'POST',
      body: JSON.stringify({ email, otp }),
      headers: { 'Content-Type': 'application/json' },
    });

    if (res.ok) {
      router.push('/admin');
    } else {
      const data = await res.json();
      setError(data.error || 'OTP verification failed');
    }
  };

  return (
    <section className="contact-section section-padding">
      <div className="container">
        <div className="contact-wrapper">
          <div className="row g-4 justify-content-center">
            <div className="col-lg-6 pt-4">
              <div className="contact-content text-center pt-4 mb-4">
                <h2 className="text-black">{step === 'login' ? 'Admin Login' : 'Enter OTP'}</h2>
              </div>
              {error && <p className="text-danger text-center mb-3">{error}</p>}

              {step === 'login' ? (
                <form onSubmit={handleLogin} className="contact-form-items">
                  <div className="form-clt mb-3">
                    <span>Email</span>
                    <input
                      type="email"
                      name="email"
                      placeholder="admin@example.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      required
                    />
                  </div>
                  <div className="form-clt mb-3">
                    <span>Password</span>
                    <input
                      type="password"
                      name="password"
                      placeholder="********"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      required
                    />
                  </div>
                  <div className="text-center">
                    <button type="submit" className="theme-btn">
                      <span>Login <i className="icon-arrow-right"></i></span>
                    </button>
                  </div>
                </form>
              ) : (
                <form onSubmit={handleOtpVerify} className="contact-form-items">
                  <div className="form-clt mb-3">
                    <span>Enter OTP sent to email</span>
                    <input
                      type="text"
                      name="otp"
                      placeholder="6-digit code"
                      value={otp}
                      onChange={(e) => setOtp(e.target.value)}
                      required
                    />
                  </div>
                  <div className="text-center">
                    <button type="submit" className="theme-btn">
                      <span>Verify OTP <i className="icon-arrow-right"></i></span>
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
