'use client';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';

const addressSchema = z.object({
  fullName: z.string().min(2, 'Full name is required'),
  email: z.string().email('Invalid email address'),
  phone: z.string().min(10, 'Phone number is required'),
  street: z.string().min(5, 'Street address is required'),
  city: z.string().min(2, 'City is required'),
  state: z.string().min(2, 'State is required'),
  zipCode: z.string().min(5, 'ZIP Code is required'),
  country: z.string().min(2, 'Country is required'),
});

export type AddressFormData = z.infer<typeof addressSchema>;

interface AddressFormProps {
  onSubmit: (data: AddressFormData) => void;
  defaultEmail?: string;
}

export function AddressForm({ onSubmit, defaultEmail }: AddressFormProps) {
  const { register, handleSubmit, formState: { errors } } = useForm<AddressFormData>({
    resolver: zodResolver(addressSchema),
    defaultValues: { email: defaultEmail || '' }
  });

  const inputClasses = "w-full h-12 px-4 rounded-xl border border-slate-200/80 bg-slate-50/50 text-slate-900 placeholder:text-slate-400 focus:bg-white focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 outline-none transition-all dark:border-slate-800/80 dark:bg-slate-900/50 dark:text-white dark:focus:bg-slate-900 dark:focus:border-indigo-400 dark:focus:ring-indigo-400/10 text-sm font-medium";
  const labelClasses = "block text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300 mb-1.5";

  return (
    <form id="address-form" onSubmit={handleSubmit(onSubmit)} className="space-y-5">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <div>
          <label className={labelClasses}>Full Name</label>
          <input {...register('fullName')} placeholder="John Doe" className={inputClasses} />
          {errors.fullName && <p className="text-rose-500 text-xs font-semibold mt-1.5">{errors.fullName.message}</p>}
        </div>
        <div>
          <label className={labelClasses}>Email Address</label>
          <input {...register('email')} placeholder="john@example.com" className={inputClasses} />
          {errors.email && <p className="text-rose-500 text-xs font-semibold mt-1.5">{errors.email.message}</p>}
        </div>
        <div>
          <label className={labelClasses}>Phone Number</label>
          <input {...register('phone')} placeholder="+1 (555) 000-0000" className={inputClasses} />
          {errors.phone && <p className="text-rose-500 text-xs font-semibold mt-1.5">{errors.phone.message}</p>}
        </div>
        <div>
          <label className={labelClasses}>Street Address</label>
          <input {...register('street')} placeholder="123 Luxury Avenue, Suite 400" className={inputClasses} />
          {errors.street && <p className="text-rose-500 text-xs font-semibold mt-1.5">{errors.street.message}</p>}
        </div>
        <div>
          <label className={labelClasses}>City</label>
          <input {...register('city')} placeholder="New York" className={inputClasses} />
          {errors.city && <p className="text-rose-500 text-xs font-semibold mt-1.5">{errors.city.message}</p>}
        </div>
        <div>
          <label className={labelClasses}>State / Province</label>
          <input {...register('state')} placeholder="NY" className={inputClasses} />
          {errors.state && <p className="text-rose-500 text-xs font-semibold mt-1.5">{errors.state.message}</p>}
        </div>
        <div>
          <label className={labelClasses}>ZIP / Postal Code</label>
          <input {...register('zipCode')} placeholder="10001" className={inputClasses} />
          {errors.zipCode && <p className="text-rose-500 text-xs font-semibold mt-1.5">{errors.zipCode.message}</p>}
        </div>
        <div>
          <label className={labelClasses}>Country</label>
          <input {...register('country')} placeholder="United States" className={inputClasses} />
          {errors.country && <p className="text-rose-500 text-xs font-semibold mt-1.5">{errors.country.message}</p>}
        </div>
      </div>
      <button type="submit" className="hidden" id="submit-address-btn">Submit</button>
    </form>
  );
}

