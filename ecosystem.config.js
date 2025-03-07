module.exports = {
    apps: [
        {
            name: "app",
            script: "npm",
            args: "start"
        },
        {
            name: "cron",
            script: "npm",
            args: "run cron"
        }
    ]
}
