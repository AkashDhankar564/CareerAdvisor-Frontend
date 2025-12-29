export const InterventionPanel = ({ student, onSubmit }) => {
  const [selectedInterventions, setSelectedInterventions] = React.useState([]);
  const [notes, setNotes] = React.useState('');

  const interventionOptions = [
    { id: 1, label: 'Schedule one-on-one session', category: 'meeting' },
    { id: 2, label: 'Send email reminder', category: 'communication' },
    { id: 3, label: 'Recommend additional resources', category: 'resources' },
    { id: 4, label: 'Update career matching criteria', category: 'technical' },
    { id: 5, label: 'Flag for follow-up', category: 'monitoring' }
  ];

  const handleSubmit = () => {
    onSubmit({
      studentId: student.id,
      interventions: selectedInterventions,
      notes,
      timestamp: new Date().toISOString()
    });
  };

  const toggleIntervention = (id) => {
    setSelectedInterventions(prev =>
      prev.includes(id)
        ? prev.filter(i => i !== id)
        : [...prev, id]
    );
  };

  return (
    <div className="bg-white rounded-lg shadow-lg border border-gray-200 p-6">
      <h3 className="text-lg font-bold text-gray-900 mb-4">Log Intervention for {student.name}</h3>

      <div className="mb-4">
        <label className="block text-sm font-medium text-gray-700 mb-2">Select Interventions</label>
        <div className="space-y-2">
          {interventionOptions.map(option => (
            <label key={option.id} className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={selectedInterventions.includes(option.id)}
                onChange={() => toggleIntervention(option.id)}
                className="w-4 h-4 text-blue-600 rounded focus:ring-blue-500"
              />
              <span className="text-sm text-gray-700">{option.label}</span>
            </label>
          ))}
        </div>
      </div>

      <div className="mb-4">
        <label className="block text-sm font-medium text-gray-700 mb-2">Notes</label>
        <textarea
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          rows={4}
          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          placeholder="Add any additional notes or observations..."
        />
      </div>

      <div className="flex gap-3">
        <button
          onClick={handleSubmit}
          disabled={selectedInterventions.length === 0}
          className="flex-1 bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700 transition font-semibold disabled:opacity-50 disabled:cursor-not-allowed"
        >
          Log Intervention
        </button>
        <button
          onClick={() => {
            setSelectedInterventions([]);
            setNotes('');
          }}
          className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition font-semibold"
        >
          Clear
        </button>
      </div>
    </div>
  );
};