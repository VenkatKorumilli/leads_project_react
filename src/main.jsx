import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { Provider } from 'react-redux'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import { store } from './app/store.js'
import Leads from './features/leads/Leads.jsx'
import AddLead from './features/leads/AddLead.jsx'
import EditLead from './features/leads/EditLead.jsx'

export const router = createBrowserRouter([
{
path:"/",
element:<App></App>,
children:[
{
path:"/Leads",
element:<Leads></Leads>
},
{
path:"/AddLead",
element:<AddLead></AddLead>
},
{
path:"/editLead/:id",
element:<EditLead></EditLead>
}
]
}
])


createRoot(document.getElementById('root')).render(
    <Provider store={store}>
    <RouterProvider router={router}>
    <App />
    </RouterProvider>
    </Provider>
    

)
