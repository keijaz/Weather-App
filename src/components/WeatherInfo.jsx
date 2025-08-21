import React, { useEffect, useRef, useState } from 'react'

const useWeather = (initialCity) => {

  const inputRef = useRef(null);

  useEffect(() => { 
    if (inputRef.current) inputRef.current.focus(); 
  }, []);

  return { inputRef }
};

export default useWeather
