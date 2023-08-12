import React from 'react';

type InputProps = {
   label: string;
   type?: string;
   placeholder?: string;
   textarea?: boolean;
   value: string;
   setValue: React.Dispatch<React.SetStateAction<any>>;
   select?: string[];
};

export const Input = ({
   label,
   type,
   placeholder,
   textarea,
   value,
   setValue,
   select,
}: InputProps) => {
   const handleChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
      setValue(e.target.value);
   };

   return (
      <div className='w-full'>
         <label className='block text-sm font-semibold text-gray-200'>
            {label}
         </label>
         {!textarea && !select && (
            <input
               type={type}
               placeholder={placeholder}
               className='block w-full p-4 mt-2 text-sm font-medium text-gray-200 bg-gray-800 border border-gray-700 rounded-md focus:outline-none focus:border-primary'
               value={value || ''}
               onChange={handleChange as any}
            />
         )}
         {textarea && (
            <textarea
               placeholder={placeholder}
               className='block w-full p-4 mt-2 text-sm font-medium text-gray-200 bg-gray-800 border border-gray-700 rounded-md focus:outline-none focus:border-primary'
               value={value || ''}
               onChange={handleChange as any}
            />
         )}
         {select && (
            <select
               className='block w-full p-4 mt-2 text-sm font-medium text-gray-200 capitalize bg-gray-800 border border-gray-700 rounded-md focus:outline-none focus:border-primary'
               value={value}
               onChange={handleChange as any}
            >
               {select.map((option) => (
                  <option key={option} value={option}>
                     {option}
                  </option>
               ))}
            </select>
         )}
      </div>
   );
};
