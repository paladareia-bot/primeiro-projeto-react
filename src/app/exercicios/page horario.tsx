const Page = () => {
    const fulltime = Intl.DateTimeFormat('pt-BR', {
        timeStyle: 'short',
        hour12: false,
    }).format(new Date());
    var greeting = "Bom dia!  😎	";
    if (fulltime >= "12:00" && fulltime < "18:00") {
        greeting = "Boa tarde!  🤓	";
    } else if (fulltime >= "18:00") {
        greeting = "Boa noite!  🥱	"
    };
    var msg=  fulltime >= "12:00" && fulltime <= "18:00"? "Sim" : "Não";

    return (
        <div className="w-screen h-screen flex flex-col justify-center items-center 
        text-white bg-gradient-to-r from-sky-500 to-indigo-500">
            <div className="text-9xl">{fulltime}</div>
            <br></br>
            <div className="text-4xl">{greeting}</div>
        </div>
    );
}
export default Page;