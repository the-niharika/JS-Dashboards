document.addEventListener("DOMContentLoaded", function () {
  const tabs = document.querySelectorAll(".indicator");
  const imageBox = document.querySelector(".indicator-image img");
  const descriptionBox = document.querySelector("#indicator-description");
  const titleBox = document.querySelector("#indicator-title"); // Added this line

  // Content for each indicator
  const indicatorData = {
    "Moving Avg": {
      image: "Moving average-image.png",
      title: "Moving Average",
      text: `Moving Average is a fundamental technical analysis tool used to smooth out price data by creating a constantly updated average price.
      It helps in identifying the direction of the current trend and filtering out noise from random price fluctuations.
      Traders often use simple or exponential moving averages to analyze trends over short and long timeframes.
      Short-term averages respond more quickly to price changes, while longer-term ones offer a broader market perspective.
      Moving averages also serve as dynamic support and resistance levels.
      Crossovers of different moving averages often signal trend reversals or entry/exit points.`
    },
    "RSI": {
      image: "RSI-image.png",
      title: "RELATIVE STRENGTH INDEX [RSI]",
      text: `The Relative Strength Index (RSI) is a momentum oscillator that measures the speed and change of price movements on a scale from 0 to 100.
      Traditionally, RSI values above 70 indicate overbought conditions, while values below 30 suggest oversold conditions.
      It helps traders identify potential reversal points and assess whether a stock is trending strongly or losing momentum.
      RSI is particularly useful when confirming other indicators or patterns.
      It can also detect divergence between price and momentum, which may indicate an upcoming trend reversal.
      Overall, RSI provides insights into market strength and timing for entry or exit.`
    },
    "MACD": {
      image: "MACD-Image.png",
      title: "Moving Average Convergence Divergence",
      text: `MACD (Moving Average Convergence Divergence) is a versatile trend-following momentum indicator that shows the relationship between two moving averages.
      The MACD line and signal line help identify bullish or bearish signals through crossovers.
      A histogram component visualizes the difference between the two lines, revealing momentum shifts.
      MACD is effective in spotting divergences, which occur when price and indicator move in opposite directions, often predicting reversals.
      It works well in trending markets and helps confirm entry and exit points.
      This indicator can be fine-tuned with different timeframes based on the trading strategy used.`
    },
    "Bollinger": {
      image: "Bollinger-image.png",
      title: "Bollinger",
      text: `Bollinger Bands are a popular volatility indicator made up of a central moving average and two price bands above and below it.
      These bands expand and contract based on market volatility.
      When prices move closer to the upper band, the asset may be overbought; near the lower band, it may be oversold.
      The width of the bands provides insight into market activity — wider bands mean higher volatility.
      Traders use Bollinger Bands to identify breakout opportunities, price extremes, and trend reversals.
      The bands also help in timing trades, especially when used with other indicators such as RSI or MACD.`
    },
    "Volume": {
      image: "Volume-Image.png",
      title: "Volume",
      text: `Volume is one of the most important indicators for confirming trends and patterns.
      It reflects the number of shares or contracts traded in a given period and provides insight into the strength or weakness of a price move.
      High volume during an uptrend confirms strong buying interest, while low volume could suggest a weak trend or lack of conviction.
      Volume spikes often precede major price movements, acting as early warning signals.
      By analyzing volume in conjunction with price action, traders can better validate breakouts, reversals, or continuations.
      Volume indicators are key tools in technical analysis and are often paired with price-based indicators for reliable signals.`
    }
  };

  tabs.forEach(tab => {
    tab.addEventListener("click", () => {
      tabs.forEach(t => t.classList.remove("active"));
      tab.classList.add("active");

      const selected = tab.textContent.trim();
      if (indicatorData[selected]) {
        imageBox.src = indicatorData[selected].image || "";
        imageBox.alt = selected + " Graph";
        titleBox.textContent = indicatorData[selected].title || ""; // Set title text
        descriptionBox.textContent = indicatorData[selected].text;
      }
    });
  });

  // Default active tab
  if (tabs.length > 0) {
    tabs[0].click();
  }
});
