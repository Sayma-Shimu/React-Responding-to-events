const handleClick = ()=>{
    alert('button click hoyeche')
}

let btn = <button onClick={handleClick} className=" bg-amber-600 text-xl text-black rounded-lg p-2">Click Here</button>

const Button = () => {
  return (
    <div >{btn}</div>
  )
}

export default Button