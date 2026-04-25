import { Component } from "react";

class ClassBasedComponent extends Component {
	state = {
		showText: false,
		changeColor: false,
		count: 0,
		changeCountStyle: false,
	};

	handleClick = () => {
		const { showText, changeColor } = this.state;

		this.setState({
			showText: !showText,
			changeColor: !changeColor,
		});
	};

	handleCount = () => {
		this.setState({
			...this.state,
			count: this.state.count + 1,
		});
	};

	componentDidMount() {
		this.setState({
			showText: !this.state.showText,
		});
	}

	componentDidUpdate(prevProps, prevState) {
		if (
			prevState &&
			prevState.count !== this.state.count &&
			this.state.count === 10
		) {
			this.setState({
				...this.state,
				changeCountStyle: true,
			});
		}
	}

	render() {
		const { showText, changeColor, count, changeCountStyle } = this.state;

		return (
			<div>
				{showText ? (
					<h4 style={{ color: changeColor ? "red" : "green" }}>
						Class based component
					</h4>
				) : null}
				<button onClick={this.handleClick}>Toggle button</button>
				<button
					onClick={this.handleCount}
					style={{
						marginLeft: "10px",
						backgroundColor: "#fff",
						color: "#000",
					}}
				>
					Increase Number
				</button>
				<h3
					style={{
						color: changeCountStyle ? "#ff0000" : "#fff",
						fontSize: changeCountStyle ? "30px" : "",
					}}
				>
					Count: {count}
				</h3>
			</div>
		);
	}
}

export default ClassBasedComponent;
