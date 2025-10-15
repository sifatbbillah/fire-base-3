import { useRef, useState } from 'react';
import {
  createUserWithEmailAndPassword,
  sendEmailVerification,
  sendPasswordResetEmail,
  updateProfile,
} from 'firebase/auth';
import { auth } from '../../fire-base/fire-base';
import { Link } from 'react-router-dom';

const Register = () => {
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [accepted, setAccepted] = useState(false);

  // ✅ useRef for email input
  const emailRef = useRef(null);

  // 🔹 Registration handler
  const handleRegister = (event) => {
    event.preventDefault();

    const email = event.target.email.value;
    const password = event.target.password.value;
    const name = event.target.name.value;
    const photo = event.target.photo.value;
    if (!accepted) {
      setError('⚠️ Please accept the Terms and Conditions before registering.');
      return;
    }
console.log('photo url',name, photo);
    // ✅ Password validation
    const PasswordPattern = /^.{6,}$/;
    const PasswordPattern1 = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}$/;

    if (!PasswordPattern.test(password)) {
      setError('Password must be at least 6 characters.');
      return;
    } else if (!PasswordPattern1.test(password)) {
      setError('Password must include uppercase, lowercase, and a number.');
      return;
    }

    setError('');
    setSuccess(false);

    // ✅ Firebase registration
    createUserWithEmailAndPassword(auth, email, password)
      .then((result) => {
        console.log('✅ New user created:', result.user);
        setSuccess(true);
        setError('');
        event.target.reset();
        setAccepted(false);
//update Profile User name and photo
const Profile ={
  displayname : name,
  photoURL : photo,
}
updateProfile(result.user,Profile)

.then(()=>{})
.catch()

        // ✅ Send verification email
        sendEmailVerification(result.user)
          .then(() => {
            alert('Verification email sent. Please check your inbox.');
          })
          .catch((error) => {
            console.error('❌ Error sending verification email:', error);
          });
      })
      .catch((error) => {
        console.error('❌ Error happened:', error);
        setError(error.message);
      });
  };

  // 🔹 Forgot password handler using ref
  const handleForgetPassword = async () => {
    const email = emailRef.current?.value;

    if (!email) {
      alert('Please enter your email address first.');
      return;
    }

    try {
      await sendPasswordResetEmail(auth, email);
      alert('Password reset email sent! Please check your inbox.');
    } catch (error) {
      console.error('❌ Error sending reset email:', error);
      alert('Failed to send reset email. Please check your email.');
    }
  };

  return (
    <div className="hero bg-base-200 min-h-screen">
      <div className="hero-content flex-col lg:flex-row-reverse">
        <div className="text-center lg:text-left">
          <h1 className="text-5xl font-bold">Register now!</h1>
          <p className="py-6">
            Please fill out the form below to create your account.
          </p>
        </div>

        <div className="card bg-base-100 w-full max-w-sm shrink-0 shadow-2xl">
          <div className="card-body">
            <form onSubmit={handleRegister} className="p-6 max-w-md mx-auto">
              <fieldset className="fieldset space-y-4">
                {/* ✅ Name Field */}
<label className="label">Your Name</label>
<input
  type="text"
  name="name"
  className="input input-bordered w-full"
  placeholder="Enter your full name"
  required
/>

{/* ✅ Photo URL Field */}
<label className="label">Photo URL</label>
<input
  type="text"
  name="photo"
  className="input input-bordered w-full"
  placeholder="Enter your photo URL (optional)"
/>
                {/* ✅ Email Field */}
                <label className="label">Email</label>
                <input
                  type="email"
                  name="email"
                  ref={emailRef} // ✅ use ref here
                  className="input input-bordered w-full"
                  placeholder="Email"
                  required
                />
                 


                {/* ✅ Password Field */}
                <label className="label">Password</label>
                <div className="relative">
                  <input
                    type={showPassword ? 'text' : 'password'}
                    name="password"
                    className="input input-bordered w-full pr-10"
                    placeholder="Password"
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-3 text-gray-500"
                  >
                    {showPassword ? '🙈' : '👁️'}
                  </button>
                </div>

                {/* ✅ Terms & Conditions */}
                <div className="form-control mt-2">
                  <label className="label cursor-pointer justify-start gap-2">
                    <input
                      type="checkbox"
                      checked={accepted}
                      name="terms"
                      onChange={(e) => setAccepted(e.target.checked)}
                      className="checkbox checkbox-primary"
                    />
                    <span className="label-text text-sm">
                      I accept the{' '}
                      <a href="#" className="link text-blue-600 hover:underline">
                        Terms & Conditions
                      </a>
                    </span>
                  </label>
                </div>

                {/* ✅ Forgot Password */}
                <div onClick={handleForgetPassword}>
                  <a className="link link-hover text-blue-600 cursor-pointer">
                    Forgot password?
                  </a>
                </div>

                {/* ✅ Submit Button */}
                <button
                  type="submit"
                  className={`btn mt-4 w-full ${
                    accepted ? 'btn-neutral' : 'btn-disabled'
                  }`}
                  disabled={!accepted}
                >
                  Register
                </button>
              </fieldset>

              {/* ✅ Status messages */}
              {success && (
                <p className="text-green-600 mt-3">Registration successful!</p>
              )}
              {error && <p className="text-red-600 mt-3">{error}</p>}

              {/* ✅ Login link */}
              <p className="text-center mt-4 text-sm">
                Already have an account?{' '}
                <Link
                  to="/login"
                  className="link text-blue-600 hover:underline"
                >
                  Log in
                </Link>
              </p>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Register;