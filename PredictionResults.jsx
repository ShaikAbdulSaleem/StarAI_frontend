import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { DateTime } from 'luxon';

const PredictionResults = ({ token }) => {
  const { projectId } = useParams();
  const navigate = useNavigate();
  const [project, setProject] = useState(null);
  const [prediction, setPrediction] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchData();
  }, [projectId]);

  const fetchData = async () => {
    try {
      const [projectRes, predictionsRes] = await Promise.all([
        axios.get(`${process.env.REACT_APP_API_URL}/projects/${projectId}`, {
          headers: { Authorization: `Bearer ${token}` }
        }),
        axios.get(`${process.env.REACT_APP_API_URL}/projects/${projectId}/predictions`, {
          headers: { Authorization: `Bearer ${token}` }
        })
      ]);
      
      setProject(projectRes.data);
      setPrediction(predictionsRes.data[0]);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching data:', error);
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-100 flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600"></div>
      </div>
    );
  }

  if (!prediction) {
    return (
      <div className="min-h-screen bg-gray-100 py-12 px-4">
        <div className="max-w-7xl mx-auto">
          <p className="text-center text-gray-600">No analysis available yet.</p>
        </div>
      </div>
    );
  }

  const getScoreColor = (score) => {
    if (score >= 70) return 'text-green-600';
    if (score >= 40) return 'text-yellow-600';
    return 'text-red-600';
  };

  return (
    <div className="min-h-screen bg-gray-100 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <button
          onClick={() => navigate('/dashboard')}
          className="mb-6 text-indigo-600 hover:text-indigo-800"
        >
          ← Back to Dashboard
        </button>

        <div className="bg-white rounded-lg shadow-xl p-8 mb-6">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">{project.title}</h1>
          <p className="text-gray-600">{project.description}</p>
          <div className="mt-4 flex space-x-4">
            <span className="px-3 py-1 bg-indigo-100 text-indigo-800 rounded-full text-sm">
              {project.industry}
            </span>
            <span className="px-3 py-1 bg-gray-100 text-gray-800 rounded-full text-sm">
              {project.stage}
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
          <div className="bg-white rounded-lg shadow p-6">
            <h3 className="text-lg font-medium text-gray-900 mb-4">Success Score</h3>
            <div className={`text-5xl font-bold ${getScoreColor(prediction.success_score)}`}>
              {prediction.success_score}/100
            </div>
          </div>
          <div className="bg-white rounded-lg shadow p-6">
            <h3 className="text-lg font-medium text-gray-900 mb-4">Risk Score</h3>
            <div className={`text-5xl font-bold ${getScoreColor(100 - prediction.risk_score)}`}>
              {prediction.risk_score}/100
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-xl p-8 mb-6">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">⚠️ Potential Risks</h2>
          <div className="space-y-4">
            {prediction.risks && prediction.risks.map((risk, index) => (
              <div key={index} className="border-l-4 border-red-500 pl-4 py-2">
                <h4 className="font-semibold text-lg text-gray-900">{risk.factor}</h4>
                <p className="text-gray-600 mt-1">{risk.description}</p>
                {risk.mitigation && (
                  <p className="mt-2 text-sm text-gray-700">
                    <strong>Mitigation:</strong> {risk.mitigation}
                  </p>
                )}
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-xl p-8 mb-6">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">✨ Success Factors</h2>
          <div className="space-y-4">
            {prediction.success_factors && prediction.success_factors.map((factor, index) => (
              <div key={index} className="border-l-4 border-green-500 pl-4 py-2">
                <h4 className="font-semibold text-lg text-gray-900">{factor.factor}</h4>
                <p className="text-gray-600 mt-1">{factor.description}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-xl p-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">💡 Recommendations</h2>
          <div className="space-y-4">
            {prediction.recommendations && prediction.recommendations.map((rec, index) => (
              <div key={index} className="border-l-4 border-indigo-500 pl-4 py-2">
                <div className="flex justify-between items-start">
                  <h4 className="font-semibold text-lg text-gray-900">{rec.category}</h4>
                </div>
                <p className="text-gray-600 mt-1">{rec.recommendation}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default PredictionResults;
