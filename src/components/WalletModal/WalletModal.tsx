import React from 'react';
import { X, ExternalLink } from 'lucide-react';
import { WalletOption } from '../../types';
import { walletOptions } from '../../data/walletOption';

// Extend Window interface to include ethereum
declare global {
  interface Window {
    ethereum?: {
      request: (args: { method: string; params?: any[] }) => Promise<any>;
      isMetaMask?: boolean;
    };
  }
}

interface WalletModalProps {
  isOpen: boolean;
  onClose: () => void;
  onWalletSelect: (walletId: string, address: string) => void;
}

export const WalletModal: React.FC<WalletModalProps> = ({ isOpen, onClose, onWalletSelect }) => {
  if (!isOpen) return null;

  const connectToMetaMask = async () => {
    try {
      // Check if MetaMask is installed
      if (typeof window.ethereum !== 'undefined') {
        // Request account access
        const accounts = await window.ethereum.request({
          method: 'eth_requestAccounts'
        });
        
        if (accounts.length > 0) {
          const address = accounts[0];
          onWalletSelect('metamask', address);
          onClose();
        }
      } else {
        // MetaMask is not installed
        alert('MetaMask is not installed. Please install it from https://metamask.io/');
        window.open('https://metamask.io/download.html', '_blank');
      }
    } catch (error: any) {
      console.error('Error connecting to MetaMask:', error);
      if (error.code === 4001) {
        // User rejected the connection
        alert('Connection rejected. Please approve the connection to continue.');
      } else {
        alert('Failed to connect to MetaMask. Please try again.');
      }
    }
  };

  const handleWalletClick = (wallet: WalletOption) => {
    if (wallet.id === 'metamask') {
      connectToMetaMask();
    } else if (wallet.installed) {
      // For other wallets, we'll just show a message for now
      alert(`${wallet.name} integration coming soon!`);
    } else if (wallet.downloadUrl) {
      window.open(wallet.downloadUrl, '_blank');
    }
  };

  const handleBackdropClick = (e: React.MouseEvent) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  return (
    <div
      className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"
      onClick={handleBackdropClick}
    >
      <div className="bg-white rounded-2xl shadow-xl max-w-md w-full mx-4 relative animate-in fade-in-0 zoom-in-95 duration-200">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-100">
          <div>
            <h2 className="text-xl font-semibold text-gray-900">Connect Wallet</h2>
            <p className="text-sm text-gray-600 mt-1">Choose a wallet to connect to PropChain</p>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-full transition-colors"
          >
            <X className="w-5 h-5 text-gray-500" />
          </button>
        </div>

        {/* Wallet Options */}
        <div className="p-6 space-y-3">
          {walletOptions.map((wallet) => (
            <button
              key={wallet.id}
              onClick={() => handleWalletClick(wallet)}
              className="w-full flex items-center justify-between p-4 border border-gray-200 rounded-xl hover:border-blue-300 hover:bg-blue-50/50 transition-all duration-200 group"
            >
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 bg-gray-50 rounded-xl flex items-center justify-center text-2xl group-hover:bg-white transition-colors">
                  {wallet.icon}
                </div>
                <div className="text-left">
                  <div className="font-medium text-gray-900 flex items-center space-x-2">
                    <span>{wallet.name}</span>
                    {wallet.installed && (
                      <span className="px-2 py-1 bg-emerald-100 text-emerald-700 text-xs rounded-full font-medium">
                        Detected
                      </span>
                    )}
                  </div>
                  <div className="text-sm text-gray-600">{wallet.description}</div>
                </div>
              </div>
              
              <div className="flex items-center space-x-2">
                {!wallet.installed && (
                  <ExternalLink className="w-4 h-4 text-gray-400 group-hover:text-blue-500 transition-colors" />
                )}
                <div className="w-2 h-2 bg-gray-300 rounded-full group-hover:bg-blue-500 transition-colors"></div>
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};
