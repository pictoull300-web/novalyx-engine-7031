import { Route, Switch } from "wouter";
import { Provider } from "./components/provider";
import { AgentFeedback, RunableBadge } from "@runablehq/website-runtime";
import Index from "./pages/index";
import Discovery from "./pages/discovery";
import Vault from "./pages/vault";
import Pricing from "./pages/pricing";
import Shop from "./pages/shop";
import Dashboard from "./pages/dashboard";
import Admin from "./pages/admin";
import SignIn from "./pages/sign-in";
import SignUp from "./pages/sign-up";
import MondeInfini from "./pages/monde-infini";

function App() {
  return (
    <Provider>
      <Switch>
        <Route path="/" component={Index} />
        <Route path="/discovery" component={Discovery} />
        <Route path="/vault" component={Vault} />
        <Route path="/pricing" component={Pricing} />
        <Route path="/shop" component={Shop} />
        <Route path="/dashboard" component={Dashboard} />
        <Route path="/admin" component={Admin} />
        <Route path="/sign-in" component={SignIn} />
        <Route path="/sign-up" component={SignUp} />
        <Route path="/monde-infini" component={MondeInfini} />
        <Route>
          <div className="min-h-screen bg-royal-black flex items-center justify-center">
            <div className="text-center">
              <h1 className="font-display text-6xl text-gold mb-4">404</h1>
              <p className="text-muted-foreground">Page not found</p>
              <a href="/" className="inline-block mt-6 text-sm text-gold hover:text-gold-light transition-colors">
                Return home
              </a>
            </div>
          </div>
        </Route>
      </Switch>
      {import.meta.env.DEV && <AgentFeedback />}
      {<RunableBadge />}
    </Provider>
  );
}

export default App;
