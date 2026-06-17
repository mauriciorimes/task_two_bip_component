interface CardProps {
    typeUser: boolean;
}

export default function Card({ typeUser }: CardProps) {

    const listCardsVisitor = [
        {            
            cardTitle: "Tema pronto",
            cardSubTitle: "Mesmo podendo ter alterações",
            cardText: "O tema foi escolhido em cima da ideia, então é passível a mudanças."
        },
        {            
            cardTitle: "Tecnologias escolhidas",
            cardSubTitle: "React native com Typescript",
            cardText: "Escolhido ser mobile para maior aderência das crianças."
        },
    ]

    const listCardsTeach = [
        {            
            cardTitle: "Diferencial",
            cardSubTitle: "Status: falta complementar",
            cardText: "Diferencial pesquisado, faltando melhorar a a escrita."
        }
    ]

    return (
        <>
            {listCardsVisitor.map((card, i) => (
                <div key={i} className="card" style={{ width: "18rem" }}>
                    <div className="card-body">
                        <h5 className="card-title"> {card.cardTitle} </h5>
                        <h6 className="card-subtitle mb-2 text-muted"> {card.cardSubTitle} </h6>
                        <p className="card-text"> {card.cardText} </p>
                    </div>
                </div>
            ))}
            {!typeUser && listCardsTeach.map((card, i) => (
                <div key={i} className="card" style={{ width: "18rem" }}>
                    <div className="card-body">
                        <h5 className="card-title"> {card.cardTitle} </h5>
                        <h6 className="card-subtitle mb-2 text-muted"> {card.cardSubTitle} </h6>
                        <p className="card-text"> {card.cardText} </p>
                    </div>
                </div>
            ))}
        </>
    );
}
