import React, { useEffect, useState } from 'react';

const EditTextFieldPrice = ({ value, onChange, type }) => {
    ////
    const [isEditing, setIsEditing] = useState(false);
    const [tempValue, setTempValue] = useState('');
    ////Sync tempValue when value changes or when edit mode is toggled
    useEffect(() => {
        if (isEditing) {
            setTempValue(value > 0 ? value.toString() : '');
        }
    }, [isEditing, value]);
    ////
    const handleBlur = () => {
        setIsEditing(false);
        const numericValue = Number(tempValue);
        onChange(type , isNaN(numericValue) ? 0 : numericValue);
    };
    ////
    return (
        <div 
            className="flex-1 h-[50px] border md:border-gray-200 border-gray-300 rounded-md cursor-pointer"
            onClick={() => setIsEditing(true)}
            >
            <div
                className={`px-[10px] mt-0 
                    ${
                        type === 2 ? 'flex flex-row justify-end mt-[4]' : ''
                    }`
                }
            >
                {!isEditing ? (
                    <span className="text-[12px] font-light text-gray-400">
                        {type === 2 ? 'Max' : 'Min'}
                    </span>
                ) : 
                    null
                }
            </div>
            <div>
                {isEditing ? (
                    <input
                        type="number"
                        value={tempValue}
                        onChange={(e) => setTempValue(e.target.value)}
                        onBlur={handleBlur}
                        autoFocus
                        className={`text-[18px] font-medium text-black w-full h-[49px] rounded-md px-[5px]
                            ${
                                type === 2 ? 'mt-[-3]' : ''
                            }`
                        }
                    />
                ) : (
                    <div
                        className={`px-[10px] mt-[-3px] 
                            ${
                                type === 2 ? 'flex flex-row justify-end mt-[0.2]' : ''
                            }`
                        }
                    >
                        <span className="text-[18px] font-medium text-black">
                            ₹{value > 0 ? value : 0}
                        </span>
                    </div>
                )}
            </div>
            </div>

    );
};

export default EditTextFieldPrice;
