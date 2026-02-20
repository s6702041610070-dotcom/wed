function CEDEvent() {
        function clickHandler() {
            window.alert('Hello CED!!!!');
        }
    return (
        <div >
             <button onClick={clickHandler} >Click Me!!!</button>
        </div>
    )
}

export default CEDEvent;