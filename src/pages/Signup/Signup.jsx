import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Mail, Lock, User, Building2, Eye, EyeOff, ArrowRight, Check } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import styles from './Signup.module.css';

const roles = [
  { id: 'procurement_officer', label: 'Procurement Officer', description: 'Create RFQs, manage quotations' },
  { id: 'vendor', label: 'Vendor', description: 'Submit quotations, track orders' },
  { id: 'manager', label: 'Manager', description: 'Approve requests, monitor workflows' },
];

export default function Signup() {
  const navigate = useNavigate();
  const { signup } = useAuth();
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    name: '', email: '', password: '', confirmPassword: '', role: ''
  });
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setError('');
  };

  const handleNext = () => {
    if (step === 1) {
      if (!formData.name || !formData.email) {
        setError('Please fill in all fields');
        return;
      }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
        setError('Please enter a valid email address');
        return;
      }
    } else if (step === 2) {
      if (!formData.password || !formData.confirmPassword) {
        setError('Please fill in all fields');
        return;
      }
      if (formData.password.length < 6) {
        setError('Password must be at least 6 characters');
        return;
      }
      if (formData.password !== formData.confirmPassword) {
        setError('Passwords do not match');
        return;
      }
    }
    setStep(step + 1);
  };

  const handleSubmit = async () => {
    if (!formData.role) {
      setError('Please select a role');
      return;
    }

    setIsLoading(true);
    setError('');

    try {
      await signup({
        name: formData.name,
        email: formData.email,
        password: formData.password,
        role: formData.role,
      });
      navigate('/dashboard');
    } catch (err) {
      setError('Registration failed. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className={styles.container}>
      <div className={styles.formSection}>
        <div className={styles.formContainer}>
          <div className={styles.logo}>
            <Building2 size={28} />
          </div>
          <h1 className={styles.title}>Create your account</h1>
          <p className={styles.subtitle}>Join VendorBridge to streamline your procurement operations</p>

          <div className={styles.steps}>
            {[1, 2, 3].map((s) => (
              <div key={s} className={`${styles.step} ${step >= s ? styles.active : ''}`}>
                <div className={styles.stepNumber}>{step > s ? <Check size={14} /> : s}</div>
                <span className={styles.stepLabel}>
                  {s === 1 ? 'Profile' : s === 2 ? 'Security' : 'Role'}
                </span>
              </div>
            ))}
          </div>

          {error && (
            <div className={styles.errorAlert}>{error}</div>
          )}

          {step === 1 && (
            <div className={styles.formStep}>
              <div className={styles.inputGroup}>
                <label>Full Name</label>
                <div className={styles.inputWrapper}>
                  <User size={18} className={styles.inputIcon} />
                  <input
                    type="text"
                    name="name"
                    placeholder="Enter your full name"
                    value={formData.name}
                    onChange={handleChange}
                  />
                </div>
              </div>
              <div className={styles.inputGroup}>
                <label>Email Address</label>
                <div className={styles.inputWrapper}>
                  <Mail size={18} className={styles.inputIcon} />
                  <input
                    type="email"
                    name="email"
                    placeholder="Enter your email"
                    value={formData.email}
                    onChange={handleChange}
                  />
                </div>
              </div>
            </div>
          )}

          {step === 2 && (
            <div className={styles.formStep}>
              <div className={styles.inputGroup}>
                <label>Password</label>
                <div className={styles.inputWrapper}>
                  <Lock size={18} className={styles.inputIcon} />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    name="password"
                    placeholder="Create a password"
                    value={formData.password}
                    onChange={handleChange}
                  />
                  <button type="button" className={styles.togglePassword} onClick={() => setShowPassword(!showPassword)}>
                    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                </div>
              </div>
              <div className={styles.inputGroup}>
                <label>Confirm Password</label>
                <div className={styles.inputWrapper}>
                  <Lock size={18} className={styles.inputIcon} />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    name="confirmPassword"
                    placeholder="Confirm your password"
                    value={formData.confirmPassword}
                    onChange={handleChange}
                  />
                </div>
              </div>
              <div className={styles.passwordHint}>
                Must be at least 6 characters
              </div>
            </div>
          )}

          {step === 3 && (
            <div className={styles.formStep}>
              <div className={styles.inputGroup}>
                <label>Select Your Role</label>
                <div className={styles.roleGrid}>
                  {roles.map((role) => (
                    <button
                      key={role.id}
                      type="button"
                      className={`${styles.roleCard} ${formData.role === role.id ? styles.selected : ''}`}
                      onClick={() => setFormData({ ...formData, role: role.id })}
                    >
                      <span className={styles.roleName}>{role.label}</span>
                      <span className={styles.roleDesc}>{role.description}</span>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          <div className={styles.actions}>
            {step > 1 && (
              <button type="button" className={styles.backBtn} onClick={() => setStep(step - 1)}>
                Back
              </button>
            )}
            {step < 3 ? (
              <button type="button" className={styles.nextBtn} onClick={handleNext}>
                Continue
                <ArrowRight size={18} />
              </button>
            ) : (
              <button type="button" className={styles.nextBtn} onClick={handleSubmit} disabled={isLoading}>
                {isLoading ? <span className={styles.spinner} /> : 'Create Account'}
              </button>
            )}
          </div>

          <p className={styles.loginLink}>
            Already have an account? <Link to="/login">Sign in</Link>
          </p>
        </div>
      </div>

      <div className={styles.heroSection}>
        <div className={styles.heroContent}>
          <h2>Start managing procurement smarter</h2>
          <p>Join thousands of organizations using VendorBridge to streamline their vendor relationships and procurement workflows.</p>
          <div className={styles.stats}>
            <div className={styles.stat}>
              <span className={styles.statValue}>500+</span>
              <span className={styles.statLabel}>Active Vendors</span>
            </div>
            <div className={styles.stat}>
              <span className={styles.statValue}>2.5M</span>
              <span className={styles.statLabel}>Orders Processed</span>
            </div>
            <div className={styles.stat}>
              <span className={styles.statValue}>98%</span>
              <span className={styles.statLabel}>Satisfaction Rate</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}