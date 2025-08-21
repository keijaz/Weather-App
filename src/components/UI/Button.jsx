import React from 'react'
import click from '../../assets/click.mp3'


export default function Button({buttonName, func}) {

    const sound = () => {  new Audio(click).play() }

    return (

        <button 
        className='button'
        onClick={() => { sound(); func(); }}
        >
            {` ݁₊ ${buttonName} ⊹`}

        </button>

    )
}


