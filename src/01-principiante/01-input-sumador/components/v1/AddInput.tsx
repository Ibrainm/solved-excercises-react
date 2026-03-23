
import React, { useState } from 'react'

interface Props {
    value?: number;
}

export const AddInput = () => {
    const [firstValue, setFirstValue] = useState(0);
    const [secondValue, setSecondValue] = useState(0);



    return (
        <section>
            <h1> Sumador de inputs </h1>
            <div>
                <input
                    type="number"
                    onChange={e => e.target.value}
                    value={firstValue}
                />
                <span> + </span>
                <input
                    type="number"
                    onChange={e => e.target.value}
                    value={secondValue}
                />
                <h2> = {firstValue + secondValue} </h2>
            </div>
        </section>
    )
}
