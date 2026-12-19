import makeStyles from "@material-ui/styles/makeStyles";

export const useStyles = makeStyles((theme) => {
    const isLight = theme.palette.type === "light";

    return ({
        root: {
            width: "100%",
            minHeight: "100vh",
            display: "flex",
            flexDirection: "column",
        },

        body: {
            flex: 1,
            width: "100%",
            maxWidth: 1040,
            margin: "0 auto",
            boxSizing: "border-box",
            // espaço embaixo para o rodapé, que é fixo na tela
            padding: theme.spacing(4, 2, 10),
        },

        intro: {
            marginBottom: theme.spacing(3),
        },

        title: {
            fontWeight: 600,
        },

        grid: {
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(230px, 1fr))",
            gap: theme.spacing(2),
        },

        card: {
            height: "100%",
            borderRadius: 12,
            transition: "transform 150ms ease, box-shadow 150ms ease",
            "&:hover": {
                transform: "translateY(-2px)",
                boxShadow: theme.shadows[6],
            },
        },

        cardAction: {
            height: "100%",
            padding: theme.spacing(2.5),
            display: "flex",
            flexDirection: "column",
            alignItems: "flex-start",
            justifyContent: "flex-start",
        },

        icon: {
            width: 44,
            height: 44,
            borderRadius: 10,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: 22,
            color: theme.palette.primary.main,
            backgroundColor: isLight ? "rgba(0, 137, 225, 0.10)" : "rgba(0, 137, 225, 0.22)",
            marginBottom: theme.spacing(1.5),
        },

        name: {
            fontWeight: 600,
            lineHeight: 1.3,
            marginBottom: theme.spacing(0.5),
        },

        meta: {
            marginBottom: theme.spacing(1.5),
        },

        chips: {
            marginTop: "auto",
            display: "flex",
            flexWrap: "wrap",
            gap: theme.spacing(0.75),
        },

        empty: {
            textAlign: "center",
            padding: theme.spacing(6, 2),
        },
    });
});
