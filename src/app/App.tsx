import { BrowserRouter } from 'react-router-dom'

import AppRouter from './router/AppRouter'
import {
  ActivityProvider,
  AuthProvider,
  CommunityProvider,
  DashboardProvider,
  GameProvider,
  MonitoringProvider,
  NotificationProvider,
  SupportProvider,
  UserProvider,
} from './providers'

function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <DashboardProvider>
          <UserProvider>
            <SupportProvider>
              <NotificationProvider>
                <CommunityProvider>
                  <GameProvider>
                    <MonitoringProvider>
                      <ActivityProvider>
                        <AppRouter />
                      </ActivityProvider>
                    </MonitoringProvider>
                  </GameProvider>
                </CommunityProvider>
              </NotificationProvider>
            </SupportProvider>
          </UserProvider>
        </DashboardProvider>
      </AuthProvider>
    </BrowserRouter>
  )
}

export default App

