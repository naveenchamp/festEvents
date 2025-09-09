import {Component} from 'react'
import './index.css'

const registrationStatusDetails = {
  closed: 'REGISTRATIONS_CLOSED',
  done: 'REGISTERED',
  notYet: 'YET_TO_REGISTER',
}

class ActiveEventRegistrationDetails extends Component {
  render() {
    const {registrationStatus} = this.props

    if (!registrationStatus) {
      return (
        <div className="active-container default">
          <p className="active-message">
            Click on an event, to view its registration details
          </p>
        </div>
      )
    }

    switch (registrationStatus) {
      case registrationStatusDetails.closed:
        return (
          <div className="active-container closed">
            <img
              src="https://assets.ccbp.in/frontend/react-js/events-registrations-closed-img.png"
              alt="registrations closed"
              className="active-image"
            />
            <h1 className="active-heading">Registrations Are Closed Now!</h1>
            <p className="active-text">Stay tuned. We will reopen</p>
          </div>
        )

      case registrationStatusDetails.done:
        return (
          <div className="active-container registered">
            <img
              src="https://assets.ccbp.in/frontend/react-js/events-regestered-img.png"
              alt="registered"
              className="active-image"
            />
            <h1 className="active-heading">
              You have already registered for the event
            </h1>
          </div>
        )

      case registrationStatusDetails.notYet:
        return (
          <div className="active-container yet">
            <img
              src="https://assets.ccbp.in/frontend/react-js/events-register-img.png"
              alt="yet to register"
              className="active-image"
            />
            <p className="active-heading">
              A live performance brings so much to your relationship with dance
            </p>
            <button type="button" className="active-button">
              Register here
            </button>
          </div>
        )

      default:
        return (
          <div className="active-container default">
            <p className="active-message">
              Click on an event, to view its registration details
            </p>
          </div>
        )
    }
  }
}

export default ActiveEventRegistrationDetails
