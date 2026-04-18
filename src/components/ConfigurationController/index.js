import './index.css'
import ConfigurationContext from '../../context/ConfigurationContext'

const ConfigurationController = () => (
  <ConfigurationContext.Consumer>
    {value => {
      const {
        showContent,
        showLeftNavbar,
        showRightNavbar,
        onToggleShowContent,
        onToggleShowLeftNavbar,
        onToggleShowRightNavbar,
      } = value

      const onToggleShowContent1 = () => {
        onToggleShowContent()
      }
      const onToggleShowLeftNavbar1 = event => {
        onToggleShowLeftNavbar(event.target.value)
      }
      const onToggleShowRightNavbar1 = event => {
        onToggleShowRightNavbar(event.target.value)
      }

      return (
        <div className="div2">
          <h1 className="ConH1 ">Layout</h1>

          <div className="div6">
            <input
              type="checkbox"
              onChange={onToggleShowContent1}
              checked={showContent}
              id="id1"
            />
            <label htmlFor="id1" className="label1">
              Content
            </label>
          </div>
          <div className="div6">
            <input
              type="checkbox"
              onChange={onToggleShowLeftNavbar1}
              checked={showLeftNavbar}
              id="id2"
            />
            <label htmlFor="id2" className="label1">
              Left navbar
            </label>
          </div>
          <div className="div6">
            <input
              type="checkbox"
              onChange={onToggleShowRightNavbar1}
              checked={showRightNavbar}
              id="id3"
            />
            <label htmlFor="id3" className="label1">
              Right Navbar
            </label>
          </div>
        </div>
      )
    }}
  </ConfigurationContext.Consumer>
)
export default ConfigurationController
