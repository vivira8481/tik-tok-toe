import React, { useState } from 'react'

const Player = ({ initialName, symbol, isActive, onChangeName }) => {

    const [isEditing, setIsEditing] = useState(false);
    const [playerName, setPlayerName] = useState(initialName)

    const handleEditClick = () => {
        setIsEditing((isEditing) => !isEditing)

        if (isEditing) {
            onChangeName(symbol, playerName)
        }

    }

    const handleChange = (e) => {
        setPlayerName(e.target.value)
    }


    let editablePlayerName = <span className='player-name'>{playerName}</span>

    if (isEditing) {
        editablePlayerName = <input type='text' required value={playerName} onChange={handleChange} />
    }

    return (
        <li className={isActive ? "active" : undefined}>
            {editablePlayerName}
            <span className="player">
                <span className='player-symbol'>{symbol}</span>
            </span>
            <button onClick={handleEditClick}>{isEditing ? "Save" : "Edit"}</button>
        </li>
    )
}

export default Player