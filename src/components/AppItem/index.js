import './index.css'

const AppItem = props => {
  const {appDetails} = props
  const {appId, imageUrl, appName} = appDetails

  return (
    <div className="app-list-container">
      <li className="app-item-container">
        <img className="app-item-image" src={imageUrl} alt={appName} />

        <p className="app-item-description">{appName}</p>
      </li>
    </div>
  )
}

export default AppItem
