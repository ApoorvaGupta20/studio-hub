# Studio Hub

Live link: https://studio-hub-delta-kohl.vercel.app/

I made this for a creative studio where projects, clients, money, hiring and sales are all in one app. While making it I kept two moments in mind:

1. I have just opened the app. What should I do first?
2. I have to call a client in a few minutes. What should I know?

# Home
I wanted to understand my day in 5 to 8 seconds. So the top shows the date, number of calls and number of tasks. If there is a client call today, it comes next with a button to prepare for it.

After that are the 3 things to do first. Each one tells the next step, like who has to finish it or which payment to ask about. The remaining tasks come below.

"Whose court?" separates the work waiting on us from the work waiting on the client, with the number of days. At the end, all five sections show how many things need attention.

# Client page
The last message from the client is at the top, on phone also, so I don't have to scroll to find it.

Then:
- Tell them: what we are doing or have delivered
- Ask them: what we are waiting for from them
- Money: pending, overdue and paid invoices
- Hiring help for their work, and sales talks with them

# Something extra: reminder message
This was not part of the task. I wanted to add something which actually saves time. Seeing that a client has not approved something is useful, but I still have to type a message to them.

So the client page shows what is stuck, and **Write reminder** makes the message with our update, pending approvals and overdue payment. I can edit it and copy it. If nothing is pending, it writes a normal update.

# Other pages
- Projects, Finance, Hiring and Sales have "Needs attention", "All" and search
- The design system page has colours, text sizes, spacing and the components: button, input, table row, status tag, card, tabs, empty state and alert. I also added a film slate, stamps and a text box

# Choices I made
- The editor only sees Projects and Clients. Money, hiring and sales are hidden
- Hiring is for the studio team. A role can mention whose work it will help with
- I used the same client and team names as my first screen, so both feel like one company
- I wanted some character without looking unprofessional, so it has a film shoot theme
- Light and dark theme, and a smaller layout for phone

# How I used AI
I used Claude while building this. It wrote the code and sample data and suggested the client page layout.

My part:
- Deciding what Home and the client page must tell me
- Choosing which suggestions to keep
- Noticing that hiring for one client did not make sense
- Including  the reminder button to explain why it is there
- Making changes to the theme button and the phone layout
- Setting up the project, adding the code, committing and deploying it
- Testing on laptop and phone

# Run it
    npm install
    npm run dev

The data is made up (`src/data.js`) and today is fixed as 20 Nov 2026. There is no backend or login.