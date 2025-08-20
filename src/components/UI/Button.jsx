import React from 'react'

export default function Button({buttonName, func}) {

    return (

        <button 
        className='button'
        onClick={() => { func() }}
        >
            {buttonName}

        </button>

    )
}
