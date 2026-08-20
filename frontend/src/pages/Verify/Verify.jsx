import React, { useContext, useEffect, useState } from 'react';
import './Verify.css';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { StoreContext } from '../../context/StoreContext';
import axios from 'axios';
import { CheckCircle2, XCircle, Loader2, ArrowRight } from 'lucide-react';

const Verify = () => {
  const [searchParams] = useSearchParams();
  const success = searchParams.get("success");
  const orderId = searchParams.get("orderId");
  const { url } = useContext(StoreContext);
  const navigate = useNavigate();

  const [status, setStatus] = useState("verifying"); // 'verifying' | 'success' | 'failed'
  const [message, setMessage] = useState("Verifying your payment and securing your order...");

  const verifyPayment = async () => {
    try {
      const response = await axios.post(url + "/api/order/verify", { success, orderId });
      if (response.data && response.data.success) {
        setStatus("success");
        setMessage("Payment successful! Your order has been placed.");
        setTimeout(() => {
          navigate('/myorders');
        }, 2000);
      } else {
        setStatus("failed");
        setMessage("Payment verification failed or was cancelled.");
        setTimeout(() => {
          navigate('/');
        }, 3500);
      }
    } catch (error) {
      console.error("Verification error:", error);
      setStatus("failed");
      setMessage("An error occurred during verification. Please contact support if charged.");
      setTimeout(() => {
        navigate('/');
      }, 4000);
    }
  };

  useEffect(() => {
    verifyPayment();
  }, []);

  return (
    <div className='verify-page-wrapper animate-fade-in'>
      <div className="verify-card">
        {status === "verifying" && (
          <div className="verify-state verifying">
            <div className="verify-spinner-wrap">
              <Loader2 size={64} className="verify-spin-loader" />
            </div>
            <h2>Processing Payment</h2>
            <p>{message}</p>
            <span className="verify-note">Please do not refresh or close this window</span>
          </div>
        )}

        {status === "success" && (
          <div className="verify-state success animate-fade-in">
            <div className="verify-icon-wrap success-icon">
              <CheckCircle2 size={64} />
            </div>
            <h2>Payment Successful!</h2>
            <p>{message}</p>
            <p className="redirect-hint">Redirecting you to your orders tracking...</p>
            <button onClick={() => navigate('/myorders')} className="verify-action-btn">
              <span>View My Orders</span>
              <ArrowRight size={16} />
            </button>
          </div>
        )}

        {status === "failed" && (
          <div className="verify-state failed animate-fade-in">
            <div className="verify-icon-wrap error-icon">
              <XCircle size={64} />
            </div>
            <h2>Payment Unsuccessful</h2>
            <p>{message}</p>
            <p className="redirect-hint">Redirecting back to store...</p>
            <button onClick={() => navigate('/')} className="verify-action-btn">
              <span>Return to Menu</span>
              <ArrowRight size={16} />
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Verify;
