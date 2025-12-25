"use client";

import React, { useState } from 'react';
import { Button } from '../ui/Button';
import { CheckCircle2, AlertCircle } from 'lucide-react';

interface FormData {
  name: string;
  companyName: string;
  companyEmail: string;
  phoneNumber: string;
  companyWebsite: string;
}

interface FormErrors {
  name?: string;
  companyName?: string;
  companyEmail?: string;
  phoneNumber?: string;
  companyWebsite?: string;
}

export function BookDemoForm({ onSuccess }: { onSuccess?: () => void }) {
  const [formData, setFormData] = useState<FormData>({
    name: '',
    companyName: '',
    companyEmail: '',
    phoneNumber: '',
    companyWebsite: ''
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const validate = (): boolean => {
    const newErrors: FormErrors = {};
    let isValid = true;

    // Name: Required, alphanumeric (allowing spaces)
    if (!formData.name.trim()) {
      newErrors.name = 'Name is required';
      isValid = false;
    } else if (!/^[a-zA-Z0-9\s]+$/.test(formData.name)) {
      newErrors.name = 'Name must be alphanumeric';
      isValid = false;
    }

    // Company Name: Required, alphanumeric (allowing spaces)
    if (!formData.companyName.trim()) {
      newErrors.companyName = 'Company Name is required';
      isValid = false;
    } else if (!/^[a-zA-Z0-9\s]+$/.test(formData.companyName)) {
      newErrors.companyName = 'Company Name must be alphanumeric';
      isValid = false;
    }

    // Company Email: Required, valid email format
    if (!formData.companyEmail.trim()) {
      newErrors.companyEmail = 'Company Email is required';
      isValid = false;
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.companyEmail)) {
      newErrors.companyEmail = 'Invalid email format';
      isValid = false;
    }

    // Phone Number: Required, numeric, min 10 digits
    if (!formData.phoneNumber.trim()) {
      newErrors.phoneNumber = 'Phone number is required';
      isValid = false;
    } else if (!/^\d+$/.test(formData.phoneNumber)) {
      newErrors.phoneNumber = 'Phone number must contain only numbers';
      isValid = false;
    } else if (formData.phoneNumber.length < 10) {
      newErrors.phoneNumber = 'Phone number must be at least 10 digits';
      isValid = false;
    }

    // Company Website: Optional, valid URL format
    if (formData.companyWebsite.trim()) {
      // Simple regex for URL validation
      const urlPattern = /^(https?:\/\/)?([\da-z\.-]+)\.([a-z\.]{2,6})([\/\w \.-]*)*\/?$/;
      if (!urlPattern.test(formData.companyWebsite)) {
        newErrors.companyWebsite = 'Invalid URL format';
        isValid = false;
      }
    }

    setErrors(newErrors);
    return isValid;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (validate()) {
      setIsSubmitting(true);
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1500));
      setIsSubmitting(false);
      setIsSuccess(true);
      if (onSuccess) onSuccess();
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name as keyof FormErrors]) {
      setErrors(prev => ({ ...prev, [name]: undefined }));
    }
  };

  if (isSuccess) {
    return (
      <div className="flex flex-col items-center justify-center text-center py-8 space-y-4">
        <div className="h-16 w-16 bg-green-100 dark:bg-green-900/30 rounded-full flex items-center justify-center text-green-600 dark:text-green-400">
          <CheckCircle2 className="h-8 w-8" />
        </div>
        <h3 className="text-2xl font-bold text-neutral-900 dark:text-white">Request Received!</h3>
        <p className="text-neutral-600 dark:text-neutral-400">
          Thank you for your interest. Our team will contact you shortly to schedule your demo.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {/* Name */}
      <div>
        <label htmlFor="name" className="block text-sm font-medium text-neutral-700 dark:text-neutral-300 mb-1">
          Full Name *
        </label>
        <input
          type="text"
          id="name"
          name="name"
          value={formData.name}
          onChange={handleChange}
          className={`w-full px-4 py-2 rounded-lg border bg-white dark:bg-neutral-800 focus:ring-2 focus:ring-blue-500 outline-none transition-colors ${
            errors.name 
              ? 'border-red-500 focus:border-red-500' 
              : 'border-neutral-300 dark:border-neutral-700 focus:border-blue-500'
          }`}
          placeholder="John Doe"
        />
        {errors.name && (
          <p className="mt-1 text-sm text-red-500 flex items-center gap-1">
            <AlertCircle className="h-3 w-3" /> {errors.name}
          </p>
        )}
      </div>

      {/* Company Name */}
      <div>
        <label htmlFor="companyName" className="block text-sm font-medium text-neutral-700 dark:text-neutral-300 mb-1">
          Company Name *
        </label>
        <input
          type="text"
          id="companyName"
          name="companyName"
          value={formData.companyName}
          onChange={handleChange}
          className={`w-full px-4 py-2 rounded-lg border bg-white dark:bg-neutral-800 focus:ring-2 focus:ring-blue-500 outline-none transition-colors ${
            errors.companyName 
              ? 'border-red-500 focus:border-red-500' 
              : 'border-neutral-300 dark:border-neutral-700 focus:border-blue-500'
          }`}
          placeholder="PLX Marketing"
        />
        {errors.companyName && (
          <p className="mt-1 text-sm text-red-500 flex items-center gap-1">
            <AlertCircle className="h-3 w-3" /> {errors.companyName}
          </p>
        )}
      </div>

      {/* Company Email */}
      <div>
        <label htmlFor="companyEmail" className="block text-sm font-medium text-neutral-700 dark:text-neutral-300 mb-1">
          Company Email *
        </label>
        <input
          type="email"
          id="companyEmail"
          name="companyEmail"
          value={formData.companyEmail}
          onChange={handleChange}
          className={`w-full px-4 py-2 rounded-lg border bg-white dark:bg-neutral-800 focus:ring-2 focus:ring-blue-500 outline-none transition-colors ${
            errors.companyEmail 
              ? 'border-red-500 focus:border-red-500' 
              : 'border-neutral-300 dark:border-neutral-700 focus:border-blue-500'
          }`}
          placeholder="john@company.com"
        />
        {errors.companyEmail && (
          <p className="mt-1 text-sm text-red-500 flex items-center gap-1">
            <AlertCircle className="h-3 w-3" /> {errors.companyEmail}
          </p>
        )}
      </div>

      {/* Phone Number */}
      <div>
        <label htmlFor="phoneNumber" className="block text-sm font-medium text-neutral-700 dark:text-neutral-300 mb-1">
          Phone Number *
        </label>
        <input
          type="tel"
          id="phoneNumber"
          name="phoneNumber"
          value={formData.phoneNumber}
          onChange={handleChange}
          className={`w-full px-4 py-2 rounded-lg border bg-white dark:bg-neutral-800 focus:ring-2 focus:ring-blue-500 outline-none transition-colors ${
            errors.phoneNumber 
              ? 'border-red-500 focus:border-red-500' 
              : 'border-neutral-300 dark:border-neutral-700 focus:border-blue-500'
          }`}
          placeholder="1234567890"
        />
        {errors.phoneNumber && (
          <p className="mt-1 text-sm text-red-500 flex items-center gap-1">
            <AlertCircle className="h-3 w-3" /> {errors.phoneNumber}
          </p>
        )}
      </div>

      {/* Company Website */}
      <div>
        <label htmlFor="companyWebsite" className="block text-sm font-medium text-neutral-700 dark:text-neutral-300 mb-1">
          Company Website <span className="text-neutral-400 font-normal">(Optional)</span>
        </label>
        <input
          type="text"
          id="companyWebsite"
          name="companyWebsite"
          value={formData.companyWebsite}
          onChange={handleChange}
          className={`w-full px-4 py-2 rounded-lg border bg-white dark:bg-neutral-800 focus:ring-2 focus:ring-blue-500 outline-none transition-colors ${
            errors.companyWebsite 
              ? 'border-red-500 focus:border-red-500' 
              : 'border-neutral-300 dark:border-neutral-700 focus:border-blue-500'
          }`}
          placeholder="https://company.com"
        />
        {errors.companyWebsite && (
          <p className="mt-1 text-sm text-red-500 flex items-center gap-1">
            <AlertCircle className="h-3 w-3" /> {errors.companyWebsite}
          </p>
        )}
      </div>

      <div className="pt-4">
        <Button 
          type="submit" 
          fullWidth 
          disabled={isSubmitting}
          className={isSubmitting ? 'opacity-70 cursor-not-allowed' : ''}
        >
          {isSubmitting ? 'Submitting...' : 'Book Demo'}
        </Button>
      </div>
    </form>
  );
}
