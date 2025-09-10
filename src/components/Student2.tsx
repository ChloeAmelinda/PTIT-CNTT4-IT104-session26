import React from 'react';
import { useSearchParams } from 'react-router-dom';

export default function Student2() {
  const [search, setSearch] = useSearchParams();
  const [text, setText] = React.useState('');

  const handleSearch = () => {
    setSearch({ studentName: text }); 
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setText(e.target.value);
  };

  return (
    <div className='m-5 p-5 flex gap-3 border-2'>
      <input
        type="text"
        placeholder='Enter your search'
        value={text} 
        className='outline-1'
        onChange={handleChange}
      />
      <button className='bg-blue-500 text-white' onClick={handleSearch}>
        Search
      </button>
    </div>
  );
}
