// /src/components/LoginStyleWrapper.jsx
import React from 'react';

const LoginStyleWrapper = ({ children }) => {
    return (
        <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-pink-500 to-orange-500 p-4">
            <div className="bg-white/95 backdrop-blur-xl shadow-2xl rounded-3xl p-10 w-full max-w-md">
                {children}
            </div>
        </div>
    );
};

export default LoginStyleWrapper;
