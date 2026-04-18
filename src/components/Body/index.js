// Write your code here
import ConfigurationContext from '../../context/ConfigurationContext'

import './index.css'

const Body = () => (
  <ConfigurationContext.Consumer>
    {value => {
      const {showContent, showLeftNavbar, showRightNavbar} = value

      return (
        <div className="Bodydiv2 ">
          {showLeftNavbar ? (
            <div className="Bodydiv3">
              <h1 className="BodyH1">Left Navbar Menu</h1>
              <ul>
                <li className="BodyP1">item 1</li>
                <li className="BodyP1">item 2</li>
                <li className="BodyP1">item 3</li>
                <li className="BodyP1">item 4</li>
              </ul>
            </div>
          ) : null}
          {showContent ? (
            <div className="Bodydiv4">
              <h1 className="BodyH1">Content</h1>
              <p className="BodyP2">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
                eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut
                enim ad minim veniam.
              </p>
            </div>
          ) : null}
          {showRightNavbar ? (
            <div className="Bodydiv3">
              <h1 className="BodyH1">Right Navbar Menu</h1>
              <div className="div5">
                <p className="BodyP1">Ad 1</p>
              </div>
              <div className="div5">
                <p className="BodyP1">Ad 2</p>
              </div>
            </div>
          ) : null}
        </div>
      )
    }}
  </ConfigurationContext.Consumer>
)
export default Body
