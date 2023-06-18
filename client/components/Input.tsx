import React from 'react';

type InputProps = {
   label: string;
   type: string;
   placeholder: string;
   value: string;
   setValue: (value: string) => void;
   isCombo?: string[];
};
export function Input({
   label,
   type,
   placeholder,
   value,
   setValue,
   isCombo,
}: InputProps) {
   const handleOnchange = (
      e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
   ) => {
      setValue(e.target.value);
   };

   return (
      <div className='mt-1 text-sm leading-5'>
         <label className='mb-1 text-gray-400' htmlFor={label}>
            {label}
         </label>
         {!isCombo ? (
            <input
               className='w-full px-4 py-3 text-gray-100 bg-gray-900 border border-gray-700 border-solid rounded-md outline-none focus:border-violet-400'
               type={type || 'text'}
               id={label}
               placeholder={placeholder}
               onChange={handleOnchange}
               value={value}
            />
         ) : (
            <select
               className='w-full px-4 py-3 text-gray-100 bg-gray-900 border border-gray-700 border-solid rounded-md outline-none focus:border-violet-400'
               id={label}
               onChange={handleOnchange}
               value={value}
            >
               <option value='' disabled hidden>
                  {placeholder}
               </option>
               {isCombo.map((item, index) => (
                  <option key={index} value={item}>
                     {item}
                  </option>
               ))}
            </select>
         )}
      </div>
   );
}
