import React from "react";

class ContentRating extends React.Component {
  constructor(props) {
    super(props);
    // initial state: likes and dislikes set to 0
    this.state = {
      likes: 0,
      dislikes: 0,
    };
  }

  // increment likes
  handleLike = () => {
    this.setState((prevState) => ({
      likes: prevState.likes + 1,
    }));
  };

  // increment dislikes
  handleDislike = () => {
    this.setState((prevState) => ({
      dislikes: prevState.dislikes + 1,
    }));
  };

  render() {
    return (
      <>
        <div className="content-rating" style={{ fontFamily: "Arial, sans-serif" }}>
          <p>
            {/* Replace this text with any content users can like or dislike */}
            This is an example content. Do you like it?
          </p>

          <div className="rating-buttons" style={{ display: "flex", gap: "8px" }}>
            <button onClick={this.handleLike}>
              👍 Like ({this.state.likes})
            </button>

            <button onClick={this.handleDislike}>
              👎 Dislike ({this.state.dislikes})
            </button>
          </div>
        </div>
      </>
    );
  }
}

export default ContentRating;
