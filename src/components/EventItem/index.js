import {Component} from 'react'
import './index.css'

class EventItem extends Component {
  handleClick = () => {
    const {festDetails, onClickEvent} = this.props
    onClickEvent(festDetails.registrationStatus)
  }

  render() {
    const {festDetails} = this.props
    const {name, location, imageUrl} = festDetails

    return (
      <li>
        <button type="button">
          <img
            src={imageUrl}
            alt="event"
            onClick={this.handleClick}
            className="image"
          />
        </button>
        <p className="heading">{name}</p>
        <p className="location">{location}</p>
      </li>
    )
  }
}

export default EventItem
