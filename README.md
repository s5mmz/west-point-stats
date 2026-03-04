# West Point Statistics Dashboard

A clean, interactive website displaying key statistics about the United States Military Academy at West Point.

## Features

- **Search Functionality**: Real-time search across all statistics
- **Category Filters**: Filter by Admissions, Student Body, Athletics, or Military/Career
- **Top 10 Statistics**: Curated selection of the most important West Point stats
- **Responsive Design**: Works seamlessly on desktop, tablet, and mobile devices
- **Clean UI**: Professional design with smooth animations and hover effects

## Files

- `index.html` - Main HTML structure
- `styles.css` - Styling and responsive design
- `script.js` - Interactive functionality and data

## How to Use

1. Simply open `index.html` in any web browser
2. No server or installation required
3. Search for specific statistics using the search bar
4. Click category buttons to filter statistics by type

## Customizing Statistics

To add, edit, or remove statistics, open `script.js` and modify the `statistics` array. Each statistic has:

- `category`: "admissions", "student-body", "athletics", or "military"
- `title`: The statistic name
- `value`: The main number/value to display
- `description`: Detailed explanation
- `keywords`: Search terms for better filtering

## Example Statistic Entry

```javascript
{
    id: 11,
    category: "admissions",
    title: "Application Numbers",
    value: "15,000+",
    description: "West Point receives over 15,000 applications annually.",
    keywords: "applications applicants numbers volume"
}
```

## Browser Support

Works in all modern browsers including Chrome, Firefox, Safari, and Edge.

## License

Free to use and modify for educational purposes.
