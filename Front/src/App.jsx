import GlobalStyles from "./styles/GlobalStyles"
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom"
import Dashboard from "./pages/Dashboard"
import PageNotFound from "./pages/PageNotFound"
import Login from "./pages/Login"
import Bookings from "./pages/Bookings"
import Cabins from "./pages/Cabins"
import AppLayout from "./ui/AppLayout"
import { QueryClient, QueryClientProvider } from "@tanstack/react-query"
import { ReactQueryDevtools } from "@tanstack/react-query-devtools"
import { Toaster } from "react-hot-toast"
import Account from "./pages/Account"
import { DarkModeProvider } from "./context/DarkModeContext"
import Client from "./pages/Client"
import ProtectedRoute from "./ui/ProtactedRoute"
import OrderCreate from "./pages/OrderCreate"
import Booking from "./pages/Booking"
import Checkin from "./pages/Checkin"
import ProtectedPath from "./ui/ProtectedPath"

import EditOrder from "./pages/EditOrder"

import HomePage from "./pages/HomePage"
import ProtactedPathAgency from "./ui/ProtactedPathAgency"
import Email from "./pages/Email"
import EmailCreate from "./features/emails/EmailCreate"
import ProtactedPathEmplyee from "./ui/ProtactedPathEmplyee"

import Agency from "./pages/Agencies"
import Archive from "./pages/Archive"

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 60 * 1000,
    },
  },
});

const App = () => {
  return (
    <DarkModeProvider>
      <QueryClientProvider client={queryClient}>
        <ReactQueryDevtools initialIsOpen={false} />
        <GlobalStyles />
        <BrowserRouter>
          <Routes>
            
            <Route
              element={
                <ProtectedRoute>
                  <AppLayout />
                </ProtectedRoute>
              }
            >
              <Route index element={<Navigate replace to="dashboard" />} />
              && <Route path="dashboard" element={<ProtectedPath><Dashboard /></ProtectedPath>} />
              <Route path="orders" element={<ProtactedPathEmplyee><Bookings /></ProtactedPathEmplyee>} />
              <Route path="orders/:orderId" element={<Booking />} />
              <Route path="checkin/:CheckOrderId" element={<Checkin />} />
              <Route path="Edit/:EditOrderId" element={<EditOrder />} />
              <Route path="users" element={<ProtectedPath><Cabins /></ProtectedPath>} />
              <Route path="client" element={<ProtactedPathEmplyee><Client /></ProtactedPathEmplyee>} />
              <Route path="account" element={<Account />} />
              <Route path="createOrder" element={<OrderCreate />} />
              <Route path="emails" element={<ProtactedPathAgency><Email /></ProtactedPathAgency>} />
              <Route path="agencies" element={<ProtectedPath><Agency /></ProtectedPath>} />
              <Route path="agencies/:AgencyId" element={<ProtectedPath>< Email/></ProtectedPath>} />
              <Route path="agencies/:AgencyId/createEmail" element={<ProtectedPath>< EmailCreate/></ProtectedPath>} />
              <Route path="createEmail" element={<ProtactedPathAgency><EmailCreate/></ProtactedPathAgency>} />
              <Route path="archive" element={<ProtectedPath><Archive/></ProtectedPath>} />
            </Route>
            <Route path="login" element={<Login />} />
            <Route path="*" element={<PageNotFound />} />
            <Route path="/home" element={<HomePage/>} />
              
            
          </Routes>
        </BrowserRouter>
        <Toaster
          position="top-center"
          gutter={12}
          containerStyle={{ margin: '8px' }}
          toastOptions={
            {
              success: {
                duration: 3000
              },
              error: {
                duration: 5000
              },
              style: {
                fontSize: '16px',
                maxWidth: '500px',
                padding: '16px 24px',
                backgroundColor: 'var(--color-grey-0)',
                color: 'var(--color-grey-700)'
              }
            }
          }
        />
      </QueryClientProvider>
    </DarkModeProvider>
  )
}

export default App
