import React, { useEffect } from 'react';
import { X } from 'lucide-react';

const LegalModal = ({ isOpen, onClose, title, children }) => {
    useEffect(() => {
        if (isOpen) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = 'unset';
        }
        return () => {
            document.body.style.overflow = 'unset';
        };
    }, [isOpen]);

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 sm:p-6 transition-opacity duration-300">
            <div className="bg-white w-full max-w-4xl h-full max-h-[90vh] rounded-2xl shadow-2xl flex flex-col relative overflow-hidden transform transition-all duration-300">
                {/* Header */}
                <div className="flex items-center justify-between p-6 border-b border-gray-100 bg-gray-50/80 backdrop-blur-md">
                    <h2 className="text-2xl font-bold tracking-tight text-gray-900">{title}</h2>
                    <button
                        onClick={onClose}
                        className="w-10 h-10 flex flex-shrink-0 items-center justify-center rounded-full bg-red-50 text-red-500 hover:bg-red-500 hover:text-white transition-colors focus:outline-none"
                    >
                        <X className="w-5 h-5" />
                    </button>
                </div>

                {/* Content */}
                <div className="flex-1 overflow-y-auto p-6 sm:p-8 space-y-6 text-gray-700 leading-relaxed text-left">
                    {children}
                </div>

                {/* Footer */}
                <div className="p-4 border-t border-gray-100 bg-gray-50/80 backdrop-blur-md flex justify-end">
                    <button
                        onClick={onClose}
                        className="bg-gray-800 hover:bg-gray-900 text-white px-6 py-2.5 rounded-xl font-semibold transition-colors shadow-md"
                    >
                        Close
                    </button>
                </div>

            </div>
        </div>
    );
};

export default LegalModal;
