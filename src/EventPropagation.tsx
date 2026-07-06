export default function EventPropagation(){
    const handlParent = () => alert("#PARENT run");
    const handlMy = () => alert("#MY run");
    const handlChild = () => alert("#CHILD run");

    return (
        <div id="parent" onClick={handlParent}>
            親要素
            <div id="my" onClick={handlMy}>
                現在要素
                <a  id="child" href="https://wings.msn.to" onClick={handlChild}>
                子要素
                </a>
            </div>
        </div>
    )
}