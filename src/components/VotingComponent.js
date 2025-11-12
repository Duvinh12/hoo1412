import { useEffect } from 'react';
import { database } from '../firebase';

const VotingComponent = () => {
  useEffect(() => {
    const votesRef = database.ref('votes');
    votesRef.on('value', (snapshot) => {
      const data = snapshot.val();
      console.log('Votes updated:', data);
      // Cập nhật trạng thái bỏ phiếu ở đây
    });

    return () => votesRef.off();
  }, []);

  const handleVote = (voteData) => {
    const votesRef = database.ref('votes');
    votesRef.push(voteData);
  };

  return (
    <div>
      {/* Giao diện bỏ phiếu */}
      <button onClick={() => handleVote({ userId: 'userId', candidateId: 'candidateId' })}>
        Vote
      </button>on
    </div>
  );
};

export default VotingComponent;