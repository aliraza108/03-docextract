import BatchResultCard from './BatchResultCard.jsx';

export default function BatchResults({ results }) {
  return (
    <section>
      <div className="batch-results">
        {results.map((result, index) => (
          <BatchResultCard key={index} result={result} index={index} />
        ))}
      </div>
    </section>
  );
}
