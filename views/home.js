import React, { Fragment } from 'react'

import { Helmet } from 'react-helmet'

import Navbar8 from '../components/navbar8'
import Hero17 from '../components/hero17'
import Features24 from '../components/features24'
import CTA26 from '../components/cta26'
import Features25 from '../components/features25'
import Pricing14 from '../components/pricing14'
import Steps2 from '../components/steps2'
import Testimonial17 from '../components/testimonial17'
import Contact10 from '../components/contact10'
import Footer4 from '../components/footer4'
import './home.css'

const Home = (props) => {
  return (
    <div className="home-container">
      <Helmet>
        <title>Political Darling Alpaca</title>
        <meta property="og:title" content="Political Darling Alpaca" />
      </Helmet>
      <Navbar8
        page4Description={
          <Fragment>
            <span className="home-text100">Learn about Start-up support</span>
          </Fragment>
        }
        action1={
          <Fragment>
            <span className="home-text101">Sign In</span>
          </Fragment>
        }
        link2={
          <Fragment>
            <span className="home-text102">#research</span>
          </Fragment>
        }
        page1={
          <Fragment>
            <span className="home-text103">Home</span>
          </Fragment>
        }
        link1={
          <Fragment>
            <span className="home-text104">#home</span>
          </Fragment>
        }
        page4={
          <Fragment>
            <span className="home-text105">Start-ups</span>
          </Fragment>
        }
        page2={
          <Fragment>
            <span className="home-text106">Research</span>
          </Fragment>
        }
        link4={
          <Fragment>
            <span className="home-text107">#start-ups</span>
          </Fragment>
        }
        page1Description={
          <Fragment>
            <span className="home-text108">Navigate to the Home section</span>
          </Fragment>
        }
        page2Description={
          <Fragment>
            <span className="home-text109">Explore Research opportunities</span>
          </Fragment>
        }
        link3={
          <Fragment>
            <span className="home-text110">#innovation</span>
          </Fragment>
        }
        page3={
          <Fragment>
            <span className="home-text111">Innovation</span>
          </Fragment>
        }
        page3Description={
          <Fragment>
            <span className="home-text112">
              Discover Innovation initiatives
            </span>
          </Fragment>
        }
        action2={
          <Fragment>
            <span className="home-text113">Sign Up</span>
          </Fragment>
        }
      ></Navbar8>
      <Hero17
        action2={
          <Fragment>
            <span className="home-text114">Secondary action</span>
          </Fragment>
        }
        action1={
          <Fragment>
            <span className="home-text115">Main action</span>
          </Fragment>
        }
        heading1={
          <Fragment>
            <span className="home-text116">
              Empowering Innovation in Karnataka
            </span>
          </Fragment>
        }
        content1={
          <Fragment>
            <span className="home-text117">
              InnoVista is your one-stop platform for monitoring and managing
              research, IPR, innovation, and start-ups in Karnataka. Join us in
              advancing ideas towards commercial success.
            </span>
          </Fragment>
        }
      ></Hero17>
      <Features24
        feature3Description={
          <Fragment>
            <span className="home-text118">
              Collaboration Tools for Start-ups
            </span>
          </Fragment>
        }
        feature3Title={
          <Fragment>
            <span className="home-text119">Start-up Support</span>
          </Fragment>
        }
        feature2Description={
          <Fragment>
            <span className="home-text120">IPR Management</span>
          </Fragment>
        }
        feature1Title={
          <Fragment>
            <span className="home-text121">Enhanced Research Monitoring</span>
          </Fragment>
        }
        feature1Description={
          <Fragment>
            <span className="home-text122">Real-time Research Tracking</span>
          </Fragment>
        }
        feature2Title={
          <Fragment>
            <span className="home-text123">Intellectual Property Rights</span>
          </Fragment>
        }
        feature1ImgSrc="https://images.unsplash.com/photo-1724859078784-375af9d7db3e?crop=entropy&amp;cs=tinysrgb&amp;fit=max&amp;fm=jpg&amp;ixid=M3w5MTMyMXwwfDF8cmFuZG9tfHx8fHx8fHx8MTc1Nzk1MTM2MHw&amp;ixlib=rb-4.1.0&amp;q=80&amp;w=1080"
      ></Features24>
      <CTA26
        heading1={
          <Fragment>
            <span className="home-text124">
              Ready to revolutionize your research and innovation process?
            </span>
          </Fragment>
        }
        content1={
          <Fragment>
            <span className="home-text125">
              Join InnoVista today and experience a seamless platform designed
              to accelerate your ideas towards success.
            </span>
          </Fragment>
        }
        action1={
          <Fragment>
            <span className="home-text126">Get Started</span>
          </Fragment>
        }
      ></CTA26>
      <Features25
        feature3Description={
          <Fragment>
            <span className="home-text127">
              Facilitate collaboration among stakeholders for innovative
              projects
            </span>
          </Fragment>
        }
        feature1Description={
          <Fragment>
            <span className="home-text128">
              Track and manage research projects efficiently
            </span>
          </Fragment>
        }
        feature2Title={
          <Fragment>
            <span className="home-text129">IPR Management</span>
          </Fragment>
        }
        feature1Title={
          <Fragment>
            <span className="home-text130">Research Monitoring</span>
          </Fragment>
        }
        feature2Description={
          <Fragment>
            <span className="home-text131">
              Securely handle intellectual property rights
            </span>
          </Fragment>
        }
        feature3Title={
          <Fragment>
            <span className="home-text132">Innovation Collaboration</span>
          </Fragment>
        }
      ></Features25>
      <Pricing14
        plan3Price={
          <Fragment>
            <span className="home-text133">$49/mo</span>
          </Fragment>
        }
        plan3Action={
          <Fragment>
            <span className="home-text134">Get started</span>
          </Fragment>
        }
        plan11={
          <Fragment>
            <span className="home-text135">Basic plan</span>
          </Fragment>
        }
        plan1Action={
          <Fragment>
            <span className="home-text136">Sign Up Now</span>
          </Fragment>
        }
        plan31={
          <Fragment>
            <span className="home-text137">Enterprise plan</span>
          </Fragment>
        }
        plan3Feature41={
          <Fragment>
            <span className="home-text138">Feature text goes here</span>
          </Fragment>
        }
        plan1Feature2={
          <Fragment>
            <span className="home-text139">Feature 2 included</span>
          </Fragment>
        }
        plan2Feature11={
          <Fragment>
            <span className="home-text140">Feature text goes here</span>
          </Fragment>
        }
        plan3Feature51={
          <Fragment>
            <span className="home-text141">Feature text goes here</span>
          </Fragment>
        }
        plan2Feature41={
          <Fragment>
            <span className="home-text142">Feature text goes here</span>
          </Fragment>
        }
        plan2Feature2={
          <Fragment>
            <span className="home-text143">Feature text goes here</span>
          </Fragment>
        }
        plan3Feature21={
          <Fragment>
            <span className="home-text144">Feature text goes here</span>
          </Fragment>
        }
        plan2Feature4={
          <Fragment>
            <span className="home-text145">Feature text goes here</span>
          </Fragment>
        }
        plan2Yearly={
          <Fragment>
            <span className="home-text146">or $299 yearly</span>
          </Fragment>
        }
        plan1Action1={
          <Fragment>
            <span className="home-text147">Sign Up Now</span>
          </Fragment>
        }
        plan2Action={
          <Fragment>
            <span className="home-text148">Get started</span>
          </Fragment>
        }
        plan3Feature1={
          <Fragment>
            <span className="home-text149">Feature text goes here</span>
          </Fragment>
        }
        plan2Feature3={
          <Fragment>
            <span className="home-text150">Feature text goes here</span>
          </Fragment>
        }
        plan1Price1={
          <Fragment>
            <span className="home-text151">$49.99/month</span>
          </Fragment>
        }
        plan2={
          <Fragment>
            <span className="home-text152">Business plan</span>
          </Fragment>
        }
        plan2Feature21={
          <Fragment>
            <span className="home-text153">Feature text goes here</span>
          </Fragment>
        }
        plan2Action1={
          <Fragment>
            <span className="home-text154">Get started</span>
          </Fragment>
        }
        plan3Feature2={
          <Fragment>
            <span className="home-text155">Feature text goes here</span>
          </Fragment>
        }
        content1={
          <Fragment>
            <span className="home-text156">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do
              eiusmod tempor incididunt ut labore et dolore magna aliqua.
            </span>
          </Fragment>
        }
        plan2Feature1={
          <Fragment>
            <span className="home-text157">Feature text goes here</span>
          </Fragment>
        }
        heading1={
          <Fragment>
            <span className="home-text158">
              Choose the plan that suits your needs best
            </span>
          </Fragment>
        }
        plan3Feature31={
          <Fragment>
            <span className="home-text159">Feature text goes here</span>
          </Fragment>
        }
        plan1={
          <Fragment>
            <span className="home-text160">Basic Plan</span>
          </Fragment>
        }
        plan21={
          <Fragment>
            <span className="home-text161">Business plan</span>
          </Fragment>
        }
        plan1Feature11={
          <Fragment>
            <span className="home-text162">Feature 11 included</span>
          </Fragment>
        }
        plan1Feature21={
          <Fragment>
            <span className="home-text163">Feature 21 included</span>
          </Fragment>
        }
        plan3Feature5={
          <Fragment>
            <span className="home-text164">Feature text goes here</span>
          </Fragment>
        }
        plan2Yearly1={
          <Fragment>
            <span className="home-text165">or $29 monthly</span>
          </Fragment>
        }
        plan2Price={
          <Fragment>
            <span className="home-text166">$29/mo</span>
          </Fragment>
        }
        plan3Yearly1={
          <Fragment>
            <span className="home-text167">or $49 monthly</span>
          </Fragment>
        }
        plan2Feature31={
          <Fragment>
            <span className="home-text168">Feature text goes here</span>
          </Fragment>
        }
        plan3Feature11={
          <Fragment>
            <span className="home-text169">Feature text goes here</span>
          </Fragment>
        }
        plan1Yearly1={
          <Fragment>
            <span className="home-text170">$499.99/year</span>
          </Fragment>
        }
        plan2Price1={
          <Fragment>
            <span className="home-text171">$299/yr</span>
          </Fragment>
        }
        plan3Yearly={
          <Fragment>
            <span className="home-text172">or $499 yearly</span>
          </Fragment>
        }
        plan3Feature4={
          <Fragment>
            <span className="home-text173">Feature text goes here</span>
          </Fragment>
        }
        plan3Price1={
          <Fragment>
            <span className="home-text174">$499/yr</span>
          </Fragment>
        }
        plan1Feature31={
          <Fragment>
            <span className="home-text175">Feature 31 included</span>
          </Fragment>
        }
        plan1Feature3={
          <Fragment>
            <span className="home-text176">Feature 3 included</span>
          </Fragment>
        }
        plan1Yearly={
          <Fragment>
            <span className="home-text177">$299.99/year</span>
          </Fragment>
        }
        plan1Feature1={
          <Fragment>
            <span className="home-text178">Feature 1 included</span>
          </Fragment>
        }
        plan3Feature3={
          <Fragment>
            <span className="home-text179">Feature text goes here</span>
          </Fragment>
        }
        content2={
          <Fragment>
            <span className="home-text180">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit.
              <span
                dangerouslySetInnerHTML={{
                  __html: ' ',
                }}
              />
            </span>
          </Fragment>
        }
        plan3Action1={
          <Fragment>
            <span className="home-text181">Get started</span>
          </Fragment>
        }
        plan1Price={
          <Fragment>
            <span className="home-text182">$29.99/month</span>
          </Fragment>
        }
        plan3={
          <Fragment>
            <span className="home-text183">Enterprise plan</span>
          </Fragment>
        }
      ></Pricing14>
      <Steps2
        step1Description={
          <Fragment>
            <span className="home-text184">
              Sign up and create a detailed profile showcasing your expertise,
              research interests, or business goals.
            </span>
          </Fragment>
        }
        step3Description={
          <Fragment>
            <span className="home-text185">
              Share your innovative ideas, research projects, or start-up
              initiatives to gather feedback and attract potential partners.
            </span>
          </Fragment>
        }
        step2Title={
          <Fragment>
            <span className="home-text186">Connect with Stakeholders</span>
          </Fragment>
        }
        step2Description={
          <Fragment>
            <span className="home-text187">
              Easily connect with researchers, entrepreneurs, mentors,
              investors, and government officers to explore collaboration
              opportunities.
            </span>
          </Fragment>
        }
        step1Title={
          <Fragment>
            <span className="home-text188">Create a Profile</span>
          </Fragment>
        }
        step3Title={
          <Fragment>
            <span className="home-text189">Share Ideas and Projects</span>
          </Fragment>
        }
        step4Description={
          <Fragment>
            <span className="home-text190">
              Collaborate with stakeholders, receive guidance from mentors,
              secure funding from investors, and leverage government support to
              advance your ideas towards commercialization.
            </span>
          </Fragment>
        }
        step4Title={
          <Fragment>
            <span className="home-text191">
              Advance Towards Commercialization
            </span>
          </Fragment>
        }
      ></Steps2>
      <Testimonial17
        author2Position={
          <Fragment>
            <span className="home-text192">Entrepreneur</span>
          </Fragment>
        }
        author1Position={
          <Fragment>
            <span className="home-text193">Researcher</span>
          </Fragment>
        }
        author1Name={
          <Fragment>
            <span className="home-text194">John Doe</span>
          </Fragment>
        }
        author3Name={
          <Fragment>
            <span className="home-text195">Michael Johnson</span>
          </Fragment>
        }
        review2={
          <Fragment>
            <span className="home-text196">
              As a start-up founder, InnoVista has been instrumental in helping
              me track my intellectual property rights and connect with
              potential investors. It&apos;s a game-changer for the
              entrepreneurial ecosystem.
            </span>
          </Fragment>
        }
        author2Name={
          <Fragment>
            <span className="home-text197">Jane Smith</span>
          </Fragment>
        }
        author4Position={
          <Fragment>
            <span className="home-text198">Government Officer</span>
          </Fragment>
        }
        author4Name={
          <Fragment>
            <span className="home-text199">Sarah Lee</span>
          </Fragment>
        }
        content1={
          <Fragment>
            <span className="home-text200">
              InnoVista has revolutionized the way I manage my research
              projects. The platform is intuitive and efficient, allowing me to
              collaborate seamlessly with my team.
            </span>
          </Fragment>
        }
        author3Position={
          <Fragment>
            <span className="home-text201">Investor</span>
          </Fragment>
        }
        review1={
          <Fragment>
            <span className="home-text202">
              I highly recommend InnoVista to any researcher looking to
              streamline their work and enhance productivity.
            </span>
          </Fragment>
        }
        heading1={
          <Fragment>
            <span className="home-text203">Testimonials</span>
          </Fragment>
        }
        review3={
          <Fragment>
            <span className="home-text204">
              InnoVista provides a comprehensive overview of innovative projects
              and start-ups in Karnataka. It has made it easier for me to
              identify promising ventures for investment.
            </span>
          </Fragment>
        }
        review4={
          <Fragment>
            <span className="home-text205">
              InnoVista has improved the coordination between government
              initiatives and innovative projects. The platform offers valuable
              insights that support decision-making processes.
            </span>
          </Fragment>
        }
      ></Testimonial17>
      <Contact10
        content1={
          <Fragment>
            <span className="home-text206">
              We are here to assist you with any inquiries or support you may
              need. Feel free to reach out to us through the contact information
              provided below.
            </span>
          </Fragment>
        }
        location1Description={
          <Fragment>
            <span className="home-text207">
              123 Innovation Street, Bangalore, Karnataka, India
            </span>
          </Fragment>
        }
        heading1={
          <Fragment>
            <span className="home-text208">Contact Us</span>
          </Fragment>
        }
        location2Description={
          <Fragment>
            <span className="home-text209">
              456 Tech Park Avenue, Mysore, Karnataka, India
            </span>
          </Fragment>
        }
        location1={
          <Fragment>
            <span className="home-text210">Headquarters</span>
          </Fragment>
        }
        location2={
          <Fragment>
            <span className="home-text211">Support Center</span>
          </Fragment>
        }
      ></Contact10>
      <Footer4
        link5={
          <Fragment>
            <span className="home-text212">Cookies Policy</span>
          </Fragment>
        }
        link3={
          <Fragment>
            <span className="home-text213">Terms of Use</span>
          </Fragment>
        }
        link1={
          <Fragment>
            <span className="home-text214">About Us</span>
          </Fragment>
        }
        termsLink={
          <Fragment>
            <span className="home-text215">/terms</span>
          </Fragment>
        }
        link2={
          <Fragment>
            <span className="home-text216">Contact Us</span>
          </Fragment>
        }
        link4={
          <Fragment>
            <span className="home-text217">Privacy Policy</span>
          </Fragment>
        }
        cookiesLink={
          <Fragment>
            <span className="home-text218">/cookies</span>
          </Fragment>
        }
        privacyLink={
          <Fragment>
            <span className="home-text219">/privacy</span>
          </Fragment>
        }
      ></Footer4>
    </div>
  )
}

export default Home
