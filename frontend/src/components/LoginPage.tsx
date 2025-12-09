import { useState } from 'react';
import { ArrowLeft, Shield, CheckCircle2, Mail, Key, Lock } from 'lucide-react';
import { UserRole } from '../App';

interface LoginPageProps {
  role: UserRole;
  onLogin: (role: UserRole) => void;
  onBack: () => void;
}

export default function LoginPage({ role, onLogin, onBack }: LoginPageProps) {

  const [step, setStep] = useState(1);
  const [credentials, setCredentials] = useState({
    identifier: "",
    password: "",
    otp: ""
  });

  const getLoginTitle = () => {
    if (role === "government") return "Government Portal Login";
    if (role === "institution") return "Institution Portal Login";
    if (role === "teacher") return "Teacher Portal Login";
    return "Student Portal Login";
  };

  // Dynamic Labels based on Role
  const getIdentifierLabel = () => {
    if (role === "government") return "Email Address";
    if (role === "institution") return "AISHE Code";
    if (role === "teacher") return "APAR ID";
    return "Aadhaar Number";
  };

  const getIdentifierPlaceholder = () => {
    if (role === "government") return "Enter Email Address";
    if (role === "institution") return "Enter AISHE Code";
    if (role === "teacher") return "Enter APAR ID";
    return "Enter Aadhaar Number";
  };

  const handleVerifyLogin = () => {
    onLogin(role);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-emerald-50 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        
        <button
          onClick={onBack}
          className="flex items-center gap-2 text-gray-600 hover:text-indigo-600 mb-6 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Home
        </button>

        <div className="bg-white rounded-2xl shadow-xl p-8 border border-gray-200">

          <div className="text-center mb-8">
            <div className="w-16 h-16 bg-gradient-to-br from-indigo-600 to-emerald-500 rounded-xl flex items-center justify-center mx-auto mb-4">
              <Shield className="w-8 h-8 text-white" />
            </div>
            <h2 className="text-gray-900 mb-2">{getLoginTitle()}</h2>
            <p className="text-gray-600">Secure access to U-EDIP platform</p>
          </div>

          {/* Step Indicator */}
          <div className="flex items-center justify-center gap-4 mb-6">
            {/* Step 1 */}
            <div className="flex items-center gap-2">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center ${step >= 1 ? 'bg-indigo-600 text-white' : 'bg-gray-200 text-gray-500'}`}>
                {step > 1 ? <CheckCircle2 className="w-5 h-5" /> : '1'}
              </div>
              <span className="text-gray-700">ID</span>
            </div>
            <div className="w-12 h-0.5 bg-gray-300" />

            {/* Step 2 */}
            <div className="flex items-center gap-2">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center ${step >= 2 ? 'bg-indigo-600 text-white' : 'bg-gray-200 text-gray-500'}`}>
                {step > 2 ? <CheckCircle2 className="w-5 h-5" /> : '2'}
              </div>
              <span className="text-gray-700">Password</span>
            </div>
            <div className="w-12 h-0.5 bg-gray-300" />

            {/* Step 3 */}
            <div className="flex items-center gap-2">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center ${step >= 3 ? 'bg-indigo-600 text-white' : 'bg-gray-200 text-gray-500'}`}>
                3
              </div>
              <span className="text-gray-700">OTP</span>
            </div>
          </div>

          {/* STEP - 1 : Identifier */}
          {step === 1 && (
            <div className="space-y-4">
              <label className="block text-gray-700 mb-2">{getIdentifierLabel()}</label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="text"
                  value={credentials.identifier}
                  onChange={(e) => setCredentials({ ...credentials, identifier: e.target.value })}
                  placeholder={getIdentifierPlaceholder()}
                  className="w-full pl-11 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-600 outline-none"
                />
              </div>

              <button
                onClick={() => setStep(2)}
                disabled={!credentials.identifier}
                className="w-full bg-indigo-600 text-white py-3 rounded-lg hover:bg-indigo-700 disabled:bg-gray-300"
              >
                Next
              </button>
            </div>
          )}

          {/* STEP - 2 : Password */}
          {step === 2 && (
            <div className="space-y-4">
              <label className="block text-gray-700 mb-2">Password</label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="password"
                  value={credentials.password}
                  onChange={(e) => setCredentials({ ...credentials, password: e.target.value })}
                  placeholder="Enter Password"
                  className="w-full pl-11 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-600 outline-none"
                />
              </div>

              <button
                onClick={() => setStep(3)}
                disabled={!credentials.password}
                className="w-full bg-indigo-600 text-white py-3 rounded-lg hover:bg-indigo-700 disabled:bg-gray-300"
              >
                Proceed to OTP
              </button>

              <button
                className="w-full text-indigo-600"
                onClick={() => setStep(1)}
              >
                Back
              </button>
            </div>
          )}

          {/* STEP - 3 : OTP */}
          {step === 3 && (
            <div className="space-y-6">
              <p className="text-gray-600 text-center">Enter the 6-digit OTP</p>

              <div className="flex justify-center gap-3">
                {[0,1,2,3,4,5].map((index) => (
                  <input
                    key={index}
                    id={`otp-${index}`}
                    maxLength={1}
                    type="text"
                    value={credentials.otp[index] || ""}
                    className="w-12 h-12 text-center text-xl border rounded-lg focus:ring-2 focus:ring-indigo-600"
                    onChange={(e) => {
                      const val = e.target.value.replace(/[^0-9]/g, "");
                      const newOtp = credentials.otp.split("");
                      newOtp[index] = val;
                      setCredentials({ ...credentials, otp: newOtp.join("") });
                      if (val && index < 5) document.getElementById(`otp-${index+1}`)?.focus();
                    }}
                    onKeyDown={(e) => {
                      if (e.key === "Backspace" && !credentials.otp[index] && index > 0)
                        document.getElementById(`otp-${index-1}`)?.focus();
                    }}
                    onPaste={(e) => {
                      e.preventDefault();
                      const paste = e.clipboardData.getData("text").trim().slice(0, 6);
                      if (/^\d{6}$/.test(paste)) {
                        setCredentials({ ...credentials, otp: paste });
                      }
                    }}
                  />
                ))}
              </div>

              <button
                onClick={handleVerifyLogin}
                disabled={credentials.otp.length !== 6}
                className="w-full bg-emerald-600 text-white py-3 rounded-lg hover:bg-emerald-700 disabled:bg-gray-300"
              >
                Verify & Login
              </button>

              <button className="w-full text-indigo-600" onClick={() => setStep(2)}>
                Back
              </button>
            </div>
          )}

          <div className="mt-6 text-sm text-gray-500 text-center">
            Your login is secured with 2-step verification
          </div>

        </div>
      </div>
    </div>
  );
}
