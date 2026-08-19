import {
  ArrowRight,
  Check,
  Zap,
  Brain,
  BarChart3,
  Play,
  Sparkles,
} from "lucide-react";
import "./App.css";

function App() {
  const scrollToSection = (id) => {
    document.getElementById(id)?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  const handleDemoAction = (message) => {
    alert(message);
  };

  return (
    <div className="app">
      {/* NAVBAR */}
      <nav className="navbar">
        <div
          className="logo"
          onClick={() => scrollToSection("home")}
          style={{ cursor: "pointer" }}
        >
          <div className="logo-icon">
            <Sparkles size={18} />
          </div>
          <span>AIFlow</span>
        </div>

        <div className="nav-links">
          <a href="#product">Product</a>
          <a href="#solutions">Solutions</a>
          <a href="#pricing">Pricing</a>
          <a href="#resources">Resources</a>
        </div>

        <div className="nav-actions">
          <button
            className="signin"
            onClick={() =>
              handleDemoAction(
                "Sign in is available in the full AIFlow platform."
              )
            }
          >
            Sign in
          </button>

          <button
            className="nav-cta"
            onClick={() => scrollToSection("pricing")}
          >
            Get started <ArrowRight size={16} />
          </button>
        </div>
      </nav>

      {/* HERO */}
      <main>
        <section className="hero" id="home">
          <div className="hero-content">
            <div className="badge">
              <Sparkles size={14} />
              AI automation for modern teams
            </div>

            <h1>
              Turn repetitive work into{" "}
              <span>intelligent workflows.</span>
            </h1>

            <p>
              AIFlow connects your tools, automates repetitive tasks, and
              helps your team move from idea to execution faster.
            </p>

            <div className="hero-buttons">
              <button
                className="primary-btn"
                onClick={() => scrollToSection("product")}
              >
                Start building <ArrowRight size={18} />
              </button>

              <button
                className="secondary-btn"
                onClick={() => scrollToSection("solutions")}
              >
                <Play size={16} />
                See how it works
              </button>
            </div>

            <div className="hero-note">
              <Check size={15} />
              No credit card required
            </div>
          </div>

          {/* PRODUCT DASHBOARD */}
          <div className="dashboard-wrapper" id="solutions">
            <div className="dashboard">
              <div className="dashboard-top">
                <div>
                  <p className="dashboard-label">WORKSPACE</p>
                  <h3>Automation overview</h3>
                </div>

                <div className="status">
                  <span></span>
                  All systems operational
                </div>
              </div>

              <div className="stats">
                <div className="stat-card">
                  <span>Active workflows</span>
                  <strong>24</strong>
                  <small>↑ 18% this month</small>
                </div>

                <div className="stat-card">
                  <span>Tasks automated</span>
                  <strong>8,421</strong>
                  <small>↑ 32% this month</small>
                </div>

                <div className="stat-card">
                  <span>Time saved</span>
                  <strong>186h</strong>
                  <small>this month</small>
                </div>
              </div>

              <div className="workflow">
                <div className="workflow-header">
                  <div>
                    <p className="dashboard-label">RECENT WORKFLOW</p>
                    <h3>Lead qualification</h3>
                  </div>

                  <span className="running">Running</span>
                </div>

                <div className="workflow-line">
                  <div className="workflow-node">
                    <div className="node-icon purple">
                      <Zap size={17} />
                    </div>

                    <div>
                      <strong>New lead received</strong>
                      <span>Trigger</span>
                    </div>
                  </div>

                  <div className="line"></div>

                  <div className="workflow-node">
                    <div className="node-icon blue">
                      <Brain size={17} />
                    </div>

                    <div>
                      <strong>AI qualification</strong>
                      <span>Processing</span>
                    </div>
                  </div>

                  <div className="line"></div>

                  <div className="workflow-node">
                    <div className="node-icon green">
                      <Check size={17} />
                    </div>

                    <div>
                      <strong>CRM updated</strong>
                      <span>Completed</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* FEATURES */}
        <section className="features" id="product">
          <div className="section-heading">
            <div className="mini-badge">WHY AIFLOW</div>

            <h2>
              Everything your team needs
              <br />
              to automate.
            </h2>

            <p>
              Build smarter workflows without adding another layer of
              complexity to your stack.
            </p>
          </div>

          <div className="feature-grid">
            <div className="feature-card" id="automation">
              <div className="feature-icon purple-bg">
                <Zap size={22} />
              </div>

              <h3>Automate</h3>

              <p>
                Build workflows that run automatically across your favorite
                tools and eliminate repetitive work.
              </p>

              <a href="#automation">
                Explore automation <ArrowRight size={15} />
              </a>
            </div>

            <div className="feature-card" id="ai">
              <div className="feature-icon blue-bg">
                <Brain size={22} />
              </div>

              <h3>AI-powered</h3>

              <p>
                Let AI handle decisions, summaries, classification, and
                repetitive tasks while your team focuses on what matters.
              </p>

              <a href="#ai">
                Explore AI <ArrowRight size={15} />
              </a>
            </div>

            <div className="feature-card" id="analytics">
              <div className="feature-icon green-bg">
                <BarChart3 size={22} />
              </div>

              <h3>Understand</h3>

              <p>
                Track workflow performance and discover where your team can
                save time and improve efficiency.
              </p>

              <a href="#analytics">
                View analytics <ArrowRight size={15} />
              </a>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="bottom-cta" id="pricing">
          <div className="cta-content">
            <div className="mini-badge">START AUTOMATING</div>

            <h2>Make your team's time count.</h2>

            <p>Start building intelligent workflows today.</p>

            <button
              className="primary-btn"
              onClick={() =>
                handleDemoAction(
                  "Welcome to AIFlow! Your workflow workspace is ready to build."
                )
              }
            >
              Get started free <ArrowRight size={18} />
            </button>
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer id="resources">
        <div
          className="logo"
          onClick={() => scrollToSection("home")}
          style={{ cursor: "pointer" }}
        >
          <div className="logo-icon">
            <Sparkles size={18} />
          </div>

          <span>AIFlow</span>
        </div>

        <p>Intelligent automation for modern teams.</p>

        <span>© 2026 AIFlow</span>
      </footer>
    </div>
  );
}

export default App;