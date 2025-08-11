import { Layout } from './components/Layout.jsx'
import { CoffeeForm } from './components/CoffeeForm.jsx';
import { Stats } from './components/Stats.jsx';
import { History } from './components/History.jsx';
import { Hero } from './components/Hero.jsx';
import { useAuth } from './context/AuthContext.jsx';

export const App = () => {

  const { globalUser, globalData, isLoading } = useAuth();
  const isAuthenticated = globalUser;
  const isData = globalData && Object.keys(globalData || {}).length


  const authenticatedContent = (
    <>
    <Stats />
    <History />
    </>
  )

  return (
    <Layout>
      <Hero />
      <CoffeeForm isAuthenticated={isAuthenticated} />
      {isLoading && (
        <p>Loading Data...</p>
      )}
      { (isAuthenticated && isData) &&  (authenticatedContent)}
    </Layout>
  )
}
